# API Documentation

## Types and Interfaces

### SpriteFrame

Represents a single sprite frame within the atlas.

```typescript
interface SpriteFrame {
    frame: {
        x: number;      // X position in pixels
        y: number;      // Y position in pixels
        w: number;      // Width in pixels
        h: number;      // Height in pixels
    };
}
```

### SpriteAtlas

Represents the complete sprite atlas structure.

```typescript
interface SpriteAtlas {
    frames: { [key: string]: SpriteFrame };
    meta: {
        app: string;        // Application name
        image: string;      // Associated PNG filename
        size: { 
            w: number;      // Atlas width
            h: number;      // Atlas height
        };
        scale: string;      // Scale factor
    };
}
```

### WebviewMessage

Communication interface between the webview and extension.

```typescript
interface WebviewMessage {
    type: 'update' | 'updateDocument' | 'export';
    data?: SpriteAtlas;
    imageUri?: string;
    format?: string;
    template?: string;
}
```

### ExportOptions

Configuration for export operations.

```typescript
interface ExportOptions {
    format: 'json' | 'plist' | 'custom';
    template?: string;
}
```

## Class: SpriteEditorProvider

The main custom editor provider that implements VS Code's `CustomTextEditorProvider` interface.

### Methods

#### `resolveCustomTextEditor(document, webviewPanel, token)`

Called when a sprite atlas file is opened with the custom editor.

**Parameters:**
- `document: vscode.TextDocument` - The document being edited
- `webviewPanel: vscode.WebviewPanel` - The webview panel for the editor
- `token: vscode.CancellationToken` - Cancellation token

#### `updateTextDocument(document, data)`

Updates the text document with new sprite atlas data.

**Parameters:**
- `document: vscode.TextDocument` - Document to update
- `data: SpriteAtlas` - New atlas data

#### `exportDocument(document, format, template?)`

Exports the sprite atlas to different formats.

**Parameters:**
- `document: vscode.TextDocument` - Source document
- `format: string` - Export format ('json', 'plist', 'custom')
- `template?: string` - Optional Handlebars template for custom exports

## Webview Communication

The extension communicates with the webview using message passing:

### Messages from Extension to Webview

```typescript
// Update the webview with new data
{
    type: 'update',
    data: SpriteAtlas,
    imageUri: string
}
```

### Messages from Webview to Extension

```typescript
// Update the document
{
    type: 'updateDocument',
    data: SpriteAtlas
}

// Export request
{
    type: 'export',
    format: 'json' | 'plist' | 'custom',
    template?: string
}
```

## Template Variables for Custom Export

When using custom export with Handlebars templates:

- `{{meta.app}}` - Application name
- `{{meta.image}}` - Image filename
- `{{meta.size.w}}` - Atlas width
- `{{meta.size.h}}` - Atlas height
- `{{#each frames}}` - Iterate through frames
  - `{{@key}}` - Frame name
  - `{{frame.x}}` - Frame X position
  - `{{frame.y}}` - Frame Y position
  - `{{frame.w}}` - Frame width
  - `{{frame.h}}` - Frame height