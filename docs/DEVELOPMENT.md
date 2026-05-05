# Development Instructions

## Running the Extension

1. Open this folder in VS Code
2. Press `F5` to launch the Extension Development Host
3. In the new window, open a `.atlas.json` file to test the editor

## Testing with Sample Data

A sample `test.atlas.json` file is included for testing. You'll need to place a corresponding `test.atlas.png` file in the same directory for full functionality.

## Building and Packaging

- `npm run compile` - Build the extension
- `npm run watch` - Build in watch mode for development
- `npm run package` - Create production build

## Project Structure

- `src/extension.ts` - Extension entry point
- `src/spriteEditor.ts` - Custom editor provider implementation
- `webview/` - Web assets for the visual editor
  - `spriteEditor.js` - Main editor JavaScript
  - `spriteEditor.css` - Editor styles
- `package.json` - Extension manifest and configuration

## Features Implemented

✅ Custom editor provider for `.atlas.json` files
✅ Visual canvas with sprite frame overlays
✅ Frame selection and editing
✅ Add/remove frames via drawing or toolbar
✅ Resize frames with drag handles
✅ Properties panel for precise editing
✅ Export to JSON, Plist, and custom formats
✅ Handlebars template support for custom exports