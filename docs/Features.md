# Sprite Editor Features

This document lists implemented features across the VS Code extension host and the webview editor UI.

## 1. Extension Integration

### 1.1 Custom Editor Registration
- Registers custom editor view type: `sggspriteeditor.spriteAtlas`.
- Supported file selectors:
  - `*.atlas.json`
  - `*.plist`
  - `*.atlas.plist`
  - `*.atlas`

### 1.2 Explorer Commands
- `Open with Sprite Editor`
  - Opens supported atlas files in custom editor.
- `Batch Image Process`
  - Folder-context operation.
  - Convert formats (`png`, `jpg`, `webp`) or resize image sets.
  - Supports recursive traversal and extension filtering.
  - Shows progress, summary, and error reporting.
- `Generate/Open with SpriteEditor`
  - Available on `.png`, `.jpg`, `.jpeg` files.
  - Finds matching atlas by base name, or creates new `.atlas.json`.
  - Auto-fills/patches `meta.size` from image dimensions.

## 2. Outline and Structure Views

### 2.1 Native Outline (Text Documents)
- Document symbol provider for atlas documents.
- Emits hierarchical symbols:
  - `frames`
  - `meta`

### 2.2 Sprite Atlas Explorer View
- Dedicated tree view (`sggspriteeditor.atlasOutline`) for atlas structure.
- Works with both text tabs and custom editor tabs.
- Auto-refreshes on tab/document changes.

### 2.3 In-Editor Frames Panel (Left Sidebar)
- Displays all frames in a scrollable list.
- Supports:
  - Single/multi selection visuals
  - Hover highlight
  - Inline rename (`double-click` / `F2`)
  - Keyboard navigation (`ArrowUp/ArrowDown/Enter/Delete`)
  - Lock/visibility toggles
- Long names are trimmed for row display (tooltip keeps full detail).

## 3. Supported Atlas Formats

- JSON (Pixi/Phaser style)
- Plist (Cocos2d style)
- LibGDX Atlas
- Conversion is handled via parser factory and format-specific converters.

## 4. Canvas Editing and Interaction

### 4.1 Selection
- Point selection by clicking frame bounds.
- Rectangle multi-select mode.
- Selection respects lock/hidden states.

### 4.2 Transform Handles
- Move and resize for single or multi-selected frames.
- Group bounding box and handles for multi-frame transform.

### 4.3 Interaction Modes

#### Hand Mode
- Navigation-oriented mode.

#### Transform Mode
- Toolbar toggle near Hand mode.
- Selection changes are suppressed in this mode.
- Operates on currently selected frame(s) only.
- Supports:
  - Move
  - Scale via handles
  - Rotate via dedicated rotate handle
- Mutually exclusive with Rectangle Select and Create mode.

#### Create Mode
- Draw new frame rectangle directly on canvas.
- Auto-generates frame names from configurable pattern.

## 5. Frame Editing Features

### 5.1 Core Frame Actions
- Add frame
- Delete selected frame (with confirmation via host)
- Duplicate selected frame
- Rename frame (inline + properties panel)

### 5.2 Batch Alignment
- Multi-selection alignment actions:
  - Left
  - H-Center
  - Right
  - Top
  - V-Center
  - Bottom

### 5.3 Split / Grid Generation
- Toolbar button: `Split/Grid` (after `Unpack`).
- Split dialog inputs:
  - Name pattern
  - Mode: Cell size or Rows/Cols
  - Count limit (`0 = all`)
  - Start index
- Name pattern tokens:
  - `<index>`
  - `<auto_inc>`
  - `<row>`
  - `<col>`
- Generated frames are inserted into atlas and persisted.

## 6. Properties and Inspector Panels

### 6.1 Frame Properties
- Single selection editing:
  - Name
  - X/Y
  - W/H
- Multi-selection editing with common-value behavior.
- Cropped frame preview from source image.

### 6.2 Image Tools
- Format conversion: PNG/JPG/WebP
- Smart resize presets (25/50/75)
- Custom resize input
- Open image editor
- Chroma key workflow entry point

### 6.3 Chroma Key Removal
- Dedicated dialog with settings:
  - Key color (default green)
  - Threshold
  - Feather
  - Despill
  - Border
- Saves output as derived image file.

## 7. Export and Asset Operations

### 7.1 Save and History
- Save button in toolbar (`Ctrl/Cmd+S` supported in webview).
- Undo/Redo stack with configurable maximum steps.

### 7.2 Export
- Export dialog formats:
  - JSON
  - Plist
  - LibGDX Atlas
  - Custom template output

### 7.3 Unpack
- Exports all frames as individual PNGs.
- Folder picker support.
- Configurable filename pattern (`{name}` token).

### 7.4 Scale To PNG
- Scales atlas frame coordinates/sizes to target PNG dimensions.

## 8. Settings System

### 8.1 Settings Dialog
- Toolbar button beside Help.
- Settings fields:
  - Settings file path (`SpriteEditor.Settings.json`)
  - Show guideline
  - Show grid
  - Undo max steps

### 8.2 Default Settings
- Save defaults to local storage.
- Load defaults from local storage.

### 8.3 File-Based Settings
- Save settings to JSON file via extension host.
- Load settings from JSON file via extension host.
- Host returns loaded/saved file path to webview.

## 9. Layout and Usability

### 9.1 Resizable Sidebars
- Left and right side panels are resizable via splitters.

### 9.2 Collapsible Sidebars
- Left panel collapses toward left anchor.
- Right panel collapses toward right anchor.

### 9.3 Panel Composition
- Left sidebar: frame structure/list.
- Center: canvas/editor workspace.
- Right sidebar: frame properties + image tools.

## 10. Messaging and Host Bridging

### 10.1 Webview -> Host Messages
- `updateDocument`
- `applyEditRequest`
- `scaleFrames`
- `pickFolder`
- `unpackFrames`
- `convertImage`
- `smartResize`
- `smartResizeCustom`
- `saveEditedImage`
- `saveSettings`
- `loadSettings`
- `deleteFrameRequest`
- `export`
- `imageLoadError`

### 10.2 Host -> Webview Messages
- `update`
- `folderPicked`
- `settingsLoaded`
- `settingsSaved`
