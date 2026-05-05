# Sgg-SpriteEditor — User Guide

> **[← Documentation Index](index.md)** · [API Reference](API.md) · [Development Guide](DEVELOPMENT.md) · [Changelog](CHANGELOG.md)

---

## Table of Contents

1. [Installing the Extension](#1-installing-the-extension)
2. [Opening an Atlas File](#2-opening-an-atlas-file)
3. [Understanding the Editor Layout](#3-understanding-the-editor-layout)
4. [Working with Frames](#4-working-with-frames)
5. [Using Transform Tools](#5-using-transform-tools)
6. [Renaming and Organising Frames](#6-renaming-and-organising-frames)
7. [Splitting an Atlas into a Grid](#7-splitting-an-atlas-into-a-grid)
8. [Aligning Multiple Frames](#8-aligning-multiple-frames)
9. [Image Tools and Chroma Key](#9-image-tools-and-chroma-key)
10. [Batch Processing a Folder of Images](#10-batch-processing-a-folder-of-images)
11. [Generating an Atlas from an Image File](#11-generating-an-atlas-from-an-image-file)
12. [Exporting Your Atlas](#12-exporting-your-atlas)
13. [Unpacking Frames to Individual PNGs](#13-unpacking-frames-to-individual-pngs)
14. [Configuring Settings](#14-configuring-settings)
15. [Atlas File Format Reference](#15-atlas-file-format-reference)
16. [Keyboard Shortcuts](#16-keyboard-shortcuts)
17. [Troubleshooting](#17-troubleshooting)

---

## 1. Installing the Extension

**From VS Code Marketplace (recommended)**

1. Open VS Code and press `Ctrl+Shift+X` to open the Extensions panel.
2. Search for **Sgg-SpriteEditor**.
3. Click **Install**.

**From a `.vsix` file**

```
Extensions panel → ··· menu → Install from VSIX…
```

**Requirement:** VS Code `^1.105.0`.

---

## 2. Opening an Atlas File

### Open an existing atlas

| Method | Steps |
|---|---|
| **Auto-open** | Double-click any `*.atlas.json` or `*.atlas.plist` — the custom editor opens automatically. |
| **Context menu** | Right-click any `.json` file in Explorer → **Open with Sprite Editor**. |
| **Command palette** | `Ctrl+Shift+P` → `Sprite Editor: Open with Sprite Editor`. |

### Supported input formats

| Format | File patterns |
|---|---|
| JSON (Pixi / Phaser) | `*.atlas.json` |
| Plist (Cocos2d) | `*.plist`, `*.atlas.plist` |
| LibGDX Atlas | `*.atlas` |

> **Note:** The atlas PNG image must live in the same directory as the atlas file. If the image is missing you will see a grey canvas.

---

## 3. Understanding the Editor Layout

```
┌─────────────────────────────────────────────────────────┐
│  Toolbar  [ Hand | Transform | Select | Create | … ]    │
├──────────────┬──────────────────────┬────────────────────┤
│              │                      │                    │
│  Frames      │     Canvas           │  Properties        │
│  Panel       │     (sprite image    │  (X / Y / W / H)  │
│  (outline)   │      + overlays)     │                    │
│              │                      │  Image Tools       │
└──────────────┴──────────────────────┴────────────────────┘
```

| Area | Purpose |
|---|---|
| **Frames Panel** (left) | Lists every frame. Supports lock, visibility, inline rename, keyboard nav. |
| **Canvas** (center) | Visual editing surface. Frames appear as coloured overlays on the atlas image. |
| **Properties Panel** (right) | Precise numeric editing of X, Y, W, H for the selected frame(s). |
| **Image Tools** (right, lower) | Format conversion, smart resize, chroma key, open external editor. |
| **Toolbar** (top) | Mode toggles, add/delete frame, split, align, unpack, export, save, settings. |

**Tip:** Drag the dividers between panels to resize them. Click the arrow buttons to collapse either sidebar.

---

## 4. Working with Frames

### Select a frame

- **Click** a frame overlay on the canvas.
- **Click** a name in the Frames Panel.
- `ArrowUp` / `ArrowDown` in the Frames Panel to move through the list.

### Multi-select

- Hold `Ctrl` and click additional frames on the canvas or in the Frames Panel.
- Or activate **Rectangle Select** in the toolbar, then drag a lasso over the frames you want.

### Add a frame

1. Choose **Create** mode from the toolbar (pencil icon).
2. Click and drag on an empty area of the canvas.
3. Release — the new frame appears with an auto-generated name.

### Delete a frame

- Select the frame, then press `Delete` (confirmation prompt will appear).
- Or use the **delete** button in the toolbar.

### Duplicate a frame

- Select a frame, then use **Duplicate** from the toolbar.

### Move a frame

- In **Hand** or **Transform** mode, click and drag the frame body on the canvas.

### Resize a frame

- Select a frame — eight handles appear around its bounding box.
- Drag any **corner** handle to resize proportionally (hold `Shift`).
- Drag any **edge** handle to resize along one axis only.

### Edit coordinates precisely

- Select the frame and update **X**, **Y**, **W**, **H** in the **Properties Panel** on the right.

---

## 5. Using Transform Tools

The toolbar exposes four interaction modes — only one can be active at a time:

| Mode | Icon | Behaviour |
|---|---|---|
| **Hand** | ✋ | Pan the canvas. Clicking does not change selection. |
| **Transform** | ↔ | Move and scale the current selection. New clicks do not re-select. |
| **Rectangle Select** | ⬜ | Drag a lasso to multi-select. Mutually exclusive with Create. |
| **Create** | ✏️ | Draw a new frame rectangle on the canvas. |

**Rotate:** While in Transform mode, drag the circular handle above the selection bounding box.

---

## 6. Renaming and Organising Frames

### Inline rename (Frames Panel)

1. Double-click a frame name, **or** select it and press `F2`.
2. Type the new name and press `Enter` to confirm, `Escape` to cancel.

### Rename via Properties Panel

- Select a frame → edit the **Name** field in the Properties Panel → press `Enter`.

### Lock / Hide a frame

- Click the **lock** icon next to a frame name to prevent accidental edits.
- Click the **eye** icon to toggle visibility on the canvas.

---

## 7. Splitting an Atlas into a Grid

Use **Split / Grid** to fill an atlas region with uniform cells — useful for sprite sheets that follow a regular grid.

1. Select the source frame (or the whole canvas area).
2. Click **Split/Grid** in the toolbar.
3. Configure the dialog:

| Field | Description |
|---|---|
| **Name pattern** | Template for generated frame names. Tokens: `<index>`, `<auto_inc>`, `<row>`, `<col>` |
| **Mode** | *Cell size* (fixed W × H per cell) or *Rows / Cols* (divide evenly) |
| **Count limit** | Max frames to generate. `0` = all cells. |
| **Start index** | First value used for `<index>` and `<auto_inc>`. |

4. Click **Generate** — frames are inserted into the atlas and saved.

**Example name patterns:**

| Pattern | Output (4 cells) |
|---|---|
| `hero_<index>` | `hero_0`, `hero_1`, `hero_2`, `hero_3` |
| `run_r<row>_c<col>` | `run_r0_c0`, `run_r0_c1`, … |

---

## 8. Aligning Multiple Frames

1. Select two or more frames (see [Multi-select](#multi-select) above).
2. Open the **Align** menu in the toolbar.
3. Choose an alignment action:

| Action | Effect |
|---|---|
| Left | Align left edges to the leftmost selected frame |
| H-Center | Center horizontally around the group midpoint |
| Right | Align right edges to the rightmost selected frame |
| Top | Align top edges to the topmost selected frame |
| V-Center | Center vertically around the group midpoint |
| Bottom | Align bottom edges to the bottommost selected frame |

---

## 9. Image Tools and Chroma Key

The **Image Tools** section in the right sidebar provides non-destructive image utilities.

### Convert format

1. Open Image Tools.
2. Select the target format: **PNG**, **JPG**, or **WebP**.
3. Click **Convert** — a new image file is saved alongside the original.

### Smart resize

- Choose a preset: **25%**, **50%**, **75%**, or type a custom percentage.
- Click **Resize** — the atlas image is scaled and the frame coordinates are adjusted to match.

### Chroma key removal

Removes a solid-colour background (e.g. green screen) and saves the result as a new PNG.

1. Click **Chroma Key** in Image Tools.
2. Set the **Key Color** (default: green `#00ff00`).
3. Adjust **Threshold**, **Feather**, **Despill**, and **Border** as needed.
4. Click **Apply** — the processed image is saved as a derived file.

---

## 10. Batch Processing a Folder of Images

Convert or resize an entire folder of images without opening each file individually.

1. Right-click a folder in the VS Code Explorer.
2. Choose **Sprite Editor: Batch Image Process**.
3. Select the action:
   - **Convert** — choose output format (PNG / JPG / WebP) and optionally filter by input extension.
   - **Resize** — choose a target percentage or absolute size.
4. The extension processes the folder recursively, shows a progress indicator, and reports a summary when done.

---

## 11. Generating an Atlas from an Image File

Quickly bootstrap an atlas from an existing sprite sheet image.

1. Right-click a `.png`, `.jpg`, or `.jpeg` in Explorer.
2. Choose **Sprite Editor: Generate/Open with SpriteEditor**.
3. The extension:
   - Looks for an existing atlas with the same base name (e.g. `hero.atlas.json` for `hero.png`).
   - If none is found, creates a new `*.atlas.json` with `meta.size` auto-filled from the image dimensions.
   - Opens the atlas in the Sprite Editor.
4. Add frames using **Create** mode or **Split/Grid**.

---

## 12. Exporting Your Atlas

1. Click **Export** in the toolbar (or `Ctrl+Shift+E` inside the editor).
2. Choose a format:

| Format | Use case |
|---|---|
| **JSON** | Pixi.js, Phaser, web game engines |
| **Plist** | Cocos2d, iOS / macOS apps |
| **LibGDX Atlas** | Java / LibGDX projects |
| **Custom** | Any engine — write a Handlebars template |

### Custom Handlebars template

Create a `.hbs` file with the following available variables:

```handlebars
{{meta.app}}        — application name
{{meta.image}}      — image filename
{{meta.size.w}}     — atlas width
{{meta.size.h}}     — atlas height

{{#each frames}}
  {{@key}}          — frame name
  {{frame.x}}       — X position
  {{frame.y}}       — Y position
  {{frame.w}}       — width
  {{frame.h}}       — height
{{/each}}
```

---

## 13. Unpacking Frames to Individual PNGs

Export every frame as its own cropped PNG file.

1. Click **Unpack** in the toolbar.
2. Choose an output folder with the folder picker.
3. (Optional) Customise the filename pattern using the `{name}` token — e.g. `sprite_{name}.png`.
4. Click **Unpack** — one PNG per frame is written to the chosen folder.

---

## 14. Configuring Settings

Click the **Settings** button (⚙) in the toolbar to open the settings dialog.

| Setting | Description | Default |
|---|---|---|
| **Settings file path** | Path to `SpriteEditor.Settings.json` for persistent file-based config | *(workspace root)* |
| **Show guideline** | Overlay crosshair guidelines on the canvas | off |
| **Show grid** | Display a pixel grid at high zoom | off |
| **Undo max steps** | Maximum entries in the undo stack | 50 |

Settings are saved to and loaded from a JSON file so they can be committed alongside your project.

---

## 15. Atlas File Format Reference

```json
{
  "frames": {
    "hero_idle_00": { "frame": { "x": 0,   "y": 0,  "w": 64, "h": 64 } },
    "hero_idle_01": { "frame": { "x": 64,  "y": 0,  "w": 64, "h": 64 } },
    "hero_run_00":  { "frame": { "x": 128, "y": 0,  "w": 64, "h": 64 } }
  },
  "meta": {
    "app":   "sggspriteeditor",
    "image": "hero.png",
    "size":  { "w": 1024, "h": 1024 },
    "scale": "1"
  }
}
```

| Key | Type | Description |
|---|---|---|
| `frames` | object | Map of frame name → frame data |
| `frames[n].frame.x` | number | Left edge of the frame in the atlas (px) |
| `frames[n].frame.y` | number | Top edge of the frame in the atlas (px) |
| `frames[n].frame.w` | number | Frame width (px) |
| `frames[n].frame.h` | number | Frame height (px) |
| `meta.image` | string | Filename of the atlas PNG (relative to atlas file) |
| `meta.size` | object | Dimensions of the full atlas image |
| `meta.scale` | string | Scale factor, usually `"1"` |

---

## 16. Keyboard Shortcuts

These shortcuts are active when the Sprite Editor canvas is focused.

| Shortcut | Action |
|---|---|
| `Ctrl+S` | Save |
| `Ctrl+Z` | Undo |
| `Ctrl+Y` / `Ctrl+Shift+Z` | Redo |
| `Delete` | Delete selected frame |
| `F2` | Rename selected frame (Frames Panel focused) |
| `ArrowUp` / `ArrowDown` | Navigate Frames Panel |
| `Enter` | Confirm rename |
| `Escape` | Cancel rename / deselect |

---

## 17. Troubleshooting

**Canvas is grey / image not loading**
: Make sure the PNG file is in the same directory as the atlas JSON and has the exact filename referenced in `meta.image`.

**"Open with Sprite Editor" does not appear**
: The command shows only for `.json` files. Ensure the file extension is `.json`, `.atlas.json`, `.plist`, or `.atlas`.

**Undo does not work**
: The undo stack is limited. Check **Settings → Undo max steps** and increase it if needed.

**Exported plist is malformed**
: Verify that frame names do not contain characters that are invalid inside XML attribute values (`<`, `>`, `&`).

**Batch process reports errors**
: Check the **Output** panel → **Sgg-SpriteEditor** channel for the detailed error log.

---

> Made with ♥ by [SGGames](https://sggame.us) · [GitHub](https://github.com/SGGames/SpriteEditor-vscode-addon) · [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=sggames.sggspriteeditor)
