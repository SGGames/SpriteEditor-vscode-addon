<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Sgg-SpriteEditor VS Code Extension

This is a VS Code extension for editing sprite atlas files with visual frame manipulation capabilities.

## Project Structure
- Extension entry point: `src/extension.ts`
- Webview editor: `src/spriteEditor.ts`
- Web assets: `webview/` directory
- Configuration: `package.json`

## Development Guidelines
- Use TypeScript for all source code
- Follow VS Code extension development best practices
- Implement custom editor provider for sprite atlas files
- Support PNG image loading and frame manipulation
- Export to multiple formats (JSON, plist, custom templates)

## Features
- Load sprite atlas JSON files with associated PNG images
- Visual editor with frame manipulation (add/remove/move/resize/scale)
- Export to JSON, plist, or custom formats using templates
- Real-time preview of changes

## Testing
- Modern testing framework (e.g. Mocha) for unit and integration tests
- Test coverage for core functionality and edge cases

## Change Management
- Use Github and Github Actions for CI/CD
- Follow semantic versioning for releases
- Document changes in `CHANGELOG.md` with each release