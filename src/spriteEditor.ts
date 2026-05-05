import * as vscode from 'vscode';
import { outputChannel } from './output';
// `sharp` is required dynamically where used to avoid activation-time native
// module loading failures.
declare const require: any;
import * as path from 'path';
import { SpriteAtlas } from './types';
import { getNonce } from './utils/nonce';
import { TemplateEngine } from './utils/templateEngine';
import { AtlasParserFactory, AtlasFormat } from './parsers/atlasParserFactory';

export class SpriteEditorProvider implements vscode.CustomTextEditorProvider {
    
    constructor(private readonly context: vscode.ExtensionContext) {}

    public static register(context: vscode.ExtensionContext): vscode.Disposable {
        const provider = new SpriteEditorProvider(context);
        const providerRegistration = vscode.window.registerCustomEditorProvider(
            SpriteEditorProvider.viewType,
            provider
        );
        return providerRegistration;
    }

    private static readonly viewType = 'sggspriteeditor.spriteAtlas';

    public async resolveCustomTextEditor(
        document: vscode.TextDocument,
        webviewPanel: vscode.WebviewPanel,
        _token: vscode.CancellationToken
    ): Promise<void> {
        
        webviewPanel.webview.options = {
            enableScripts: true,
        };
        
        webviewPanel.webview.html = this.getHtmlForWebview(webviewPanel.webview);

        const provider = this;
        let originalFormat: AtlasFormat = 'json';

        async function updateWebview() {
            try {
                originalFormat = AtlasParserFactory.detectFormat(document.uri.fsPath);
                const spriteData = AtlasParserFactory.parse(document.getText(), originalFormat);

                let webviewImageUri: vscode.Uri | undefined;
                let imageFileUri: vscode.Uri | undefined;
                try {
                    const imageFileName = spriteData?.meta?.image;
                    if (imageFileName) {
                        const imagePath = path.join(path.dirname(document.uri.fsPath), imageFileName);
                        imageFileUri = vscode.Uri.file(imagePath);
                        webviewImageUri = webviewPanel.webview.asWebviewUri(imageFileUri);
                    }
                } catch (e) {
                    webviewImageUri = undefined;
                }

                // attempt to read actual image dimensions and include them
                let imageWidth: number | undefined;
                let imageHeight: number | undefined;
                if (imageFileUri) {
                    try {
                        let Jimp: any;
                        try { Jimp = require('jimp'); } catch (err) { outputChannel.appendLine('Jimp not available when reading image dims: ' + String(err)); }
                        if (Jimp) {
                            const img = await Jimp.read(imageFileUri.fsPath);
                            imageWidth = img.bitmap.width;
                            imageHeight = img.bitmap.height;
                        }
                    } catch (err) {
                        outputChannel.appendLine('Failed reading image dimensions: ' + String(err));
                    }
                }

                webviewPanel.webview.postMessage({
                    type: 'update',
                    data: spriteData,
                    imageUri: webviewImageUri ? webviewImageUri.toString() : undefined,
                    imageWidth,
                    imageHeight
                });
                } catch (error) {
                outputChannel.appendLine(`Failed to parse sprite atlas: ${String(error)}`);
                vscode.window.showErrorMessage(`Failed to parse sprite atlas: ${error}`);
            }
        }

        const changeDocumentSubscription = vscode.workspace.onDidChangeTextDocument(e => {
            if (e.document.uri.toString() === document.uri.toString()) {
                updateWebview();
            }
        });

        webviewPanel.onDidDispose(() => {
            changeDocumentSubscription.dispose();
        });

        webviewPanel.webview.onDidReceiveMessage(async (e) => {
            switch (e.type) {
                case 'updateDocument':
                    this.updateTextDocument(document, e.data, originalFormat);
                    return;
                case 'applyEditRequest':
                    try {
                        const payload = e.payload || e.detail || e;
                        if (payload.oldName && payload.oldName !== payload.name) {
                            const choice = await vscode.window.showWarningMessage(`Rename frame '${payload.oldName}' to '${payload.name}'?`, { modal: true }, 'Yes');
                            if (!choice) { return; }
                        }
                        const current = AtlasParserFactory.parse(document.getText(), originalFormat);
                        if (!current.frames) { current.frames = {}; }
                        if (payload.oldName && payload.oldName !== payload.name) {
                            const entry = current.frames[payload.oldName];
                            delete current.frames[payload.oldName];
                            current.frames[payload.name] = { frame: payload.frame };
                        } else if (payload.oldName) {
                            current.frames[payload.oldName].frame = payload.frame;
                        }
                        await this.updateTextDocument(document, current, originalFormat);
                    } catch (err) {
                        outputChannel.appendLine(`Failed to apply edit: ${String(err)}`);
                        vscode.window.showErrorMessage(`Failed to apply edit: ${err}`);
                    }
                    return;
                case 'scaleFrames':
                    // user requested to scale frames; optionally notify about PNG resizing
                    const newW = e.newWidth;
                    const newH = e.newHeight;
                    vscode.window.showInformationMessage(
                        `Frames were scaled by ${e.scaleX.toFixed(2)}×${e.scaleY.toFixed(2)}. ` +
                        `If you want to resize the actual image to ${newW}×${newH}, please do so manually or use an external tool.`
                    );
                    return;
                case 'pickFolder':
                    // open folder picker and send back chosen folder URI
                    try {
                        const uris = await vscode.window.showOpenDialog({ canSelectFolders: true, canSelectFiles: false, canSelectMany: false });
                        if (uris && uris.length) {
                            webviewPanel.webview.postMessage({ type: 'folderPicked', folderUri: uris[0].toString() });
                        }
                    } catch (err) {
                        // ignore
                    }
                    return;
                case 'unpackFrames':
                    try {
                        // e.files: [{ name, dataUrl }]
                        let targetUri: vscode.Uri | undefined;
                        if (e.folderUri) {
                            targetUri = vscode.Uri.parse(e.folderUri);
                        } else {
                            const uris = await vscode.window.showOpenDialog({ canSelectFolders: true, canSelectFiles: false, canSelectMany: false });
                            if (!uris || !uris.length) { return; }
                            targetUri = uris[0];
                        }
                        if (!targetUri) { return; }
                        const pattern = e.pattern || '{name}.png';
                        for (const f of e.files || []) {
                            const name = f.name;
                            const filename = pattern.replace('{name}', name);
                            const fileUri = vscode.Uri.joinPath(targetUri, filename);
                            const dataUrl: string = f.dataUrl;
                            const m = /^data:.*;base64,(.*)$/.exec(dataUrl);
                            if (!m) { continue; }
                            const b64 = m[1];
                            const bytes = Buffer.from(b64, 'base64');
                            await vscode.workspace.fs.writeFile(fileUri, bytes);
                        }
                        vscode.window.showInformationMessage(`Unpacked ${ (e.files || []).length } frames to ${targetUri.fsPath}`);
                    } catch (err) {
                        outputChannel.appendLine(`Failed to unpack frames: ${String(err)}`);
                        vscode.window.showErrorMessage(`Failed to unpack frames: ${err}`);
                    }
                    return;
                case 'convertImage':
                    try {
                        const spriteData = AtlasParserFactory.parse(document.getText(), originalFormat);
                        const imageFileName = spriteData?.meta?.image;
                        if (!imageFileName) { vscode.window.showErrorMessage('No image specified in atlas meta'); return; }
                        const imagePath = path.join(path.dirname(document.uri.fsPath), imageFileName);
                        const inputUri = vscode.Uri.file(imagePath);
                        const defaultUri = vscode.Uri.file(imagePath.replace(path.extname(imagePath), '.' + (e.format || 'png')));
                        const saveUri = await vscode.window.showSaveDialog({ defaultUri });
                        if (!saveUri) { return; }
                        // use Jimp (pure JS) for conversion
                        let Jimp: any;
                        try { Jimp = require('jimp'); } catch (err) {
                            outputChannel.appendLine('Jimp not available for conversion: ' + String(err));
                            vscode.window.showErrorMessage('The "jimp" module is not available. Install dependencies to use image conversion.');
                            return;
                        }
                        const img = await Jimp.read(inputUri.fsPath);
                        const fmt = (e.format||'png').toLowerCase();
                        if (fmt === 'png') { await img.clone().writeAsync(saveUri.fsPath); }
                        else if (fmt === 'jpg') { await img.clone().quality(90).writeAsync(saveUri.fsPath); }
                        else if (fmt === 'webp') { await img.clone().quality(90).writeAsync(saveUri.fsPath); }
                        vscode.window.showInformationMessage(`Saved converted image to ${saveUri.fsPath}`);
                    } catch (err) {
                        outputChannel.appendLine(`Conversion failed: ${String(err)}`);
                        vscode.window.showErrorMessage(`Conversion failed: ${err}`);
                    }
                    return;
                case 'smartResize':
                    try {
                        const factor = e.factor || 1;
                        const spriteData = AtlasParserFactory.parse(document.getText(), originalFormat);
                        const imageFileName = spriteData?.meta?.image;
                        if (!imageFileName) { vscode.window.showErrorMessage('No image specified in atlas meta'); return; }
                        const imagePath = path.join(path.dirname(document.uri.fsPath), imageFileName);
                        let Jimp: any;
                            try { Jimp = require('jimp'); } catch (err) {
                            outputChannel.appendLine('Jimp not available for smart resize: ' + String(err));
                            vscode.window.showErrorMessage('The "jimp" module is not available. Install dependencies to use smart resize.');
                            return;
                        }
                        const metaImg = await Jimp.read(imagePath);
                        const w = Math.max(1, Math.round((metaImg.bitmap.width||0) * factor));
                        const h = Math.max(1, Math.round((metaImg.bitmap.height||0) * factor));
                        const defaultUri = vscode.Uri.file(imagePath.replace(path.extname(imagePath), `.${w}x${h}${path.extname(imagePath)}`));
                        const saveUri = await vscode.window.showSaveDialog({ defaultUri });
                        if (!saveUri) { return; }
                        await metaImg.clone().resize(w,h).writeAsync(saveUri.fsPath);
                        vscode.window.showInformationMessage(`Saved resized image to ${saveUri.fsPath}`);
                    } catch (err) {
                        outputChannel.appendLine(`Resize failed: ${String(err)}`);
                        vscode.window.showErrorMessage(`Resize failed: ${err}`);
                    }
                    return;
                case 'smartResizeCustom':
                    try {
                        const spec = e.spec || '';
                        const spriteData = AtlasParserFactory.parse(document.getText(), originalFormat);
                        const imageFileName = spriteData?.meta?.image;
                        if (!imageFileName) { vscode.window.showErrorMessage('No image specified in atlas meta'); return; }
                        const imagePath = path.join(path.dirname(document.uri.fsPath), imageFileName);
                        let Jimp2: any;
                        try { Jimp2 = require('jimp'); } catch (err) {
                            outputChannel.appendLine('Jimp not available for custom resize: ' + String(err));
                            vscode.window.showErrorMessage('The "jimp" module is not available. Install dependencies to use custom resize.');
                            return;
                        }
                        const imgSharp = await Jimp2.read(imagePath);
                        const meta = { width: imgSharp.bitmap.width, height: imgSharp.bitmap.height } as any;
                        let w: number | undefined; let h: number | undefined;
                        if (/^max:\s*(\d+)$/i.test(spec)) {
                            const m = spec.match(/^(?:max:)\s*(\d+)/i)!;
                            const maxd = parseInt(m[1]);
                            const ratio = (meta.width && meta.height) ? Math.min(maxd / (meta.width||1), maxd / (meta.height||1)) : 1;
                            w = Math.max(1, Math.round((meta.width||0) * ratio));
                            h = Math.max(1, Math.round((meta.height||0) * ratio));
                        } else if (/^(\d+)x(\d+)$/.test(spec)) {
                            const m = spec.match(/^(\d+)x(\d+)$/)!; w = parseInt(m[1]); h = parseInt(m[2]);
                        } else if (/^(\d+)$/.test(spec)) {
                            const m = spec.match(/^(\d+)$/)!; const maxd = parseInt(m[1]);
                            const ratio = (meta.width && meta.height) ? Math.min(maxd / (meta.width||1), maxd / (meta.height||1)) : 1;
                            w = Math.max(1, Math.round((meta.width||0) * ratio));
                            h = Math.max(1, Math.round((meta.height||0) * ratio));
                        }
                        if (!w || !h) { vscode.window.showErrorMessage('Invalid spec'); return; }
                        const defaultUri = vscode.Uri.file(imagePath.replace(path.extname(imagePath), `.${w}x${h}${path.extname(imagePath)}`));
                        const saveUri = await vscode.window.showSaveDialog({ defaultUri });
                        if (!saveUri) { return; }
                        await imgSharp.clone().resize(w,h).writeAsync(saveUri.fsPath);
                        vscode.window.showInformationMessage(`Saved resized image to ${saveUri.fsPath}`);
                    } catch (err) {
                        outputChannel.appendLine(`Custom resize failed: ${String(err)}`);
                        vscode.window.showErrorMessage(`Custom resize failed: ${err}`);
                    }
                    return;
                case 'saveEditedImage':
                    try {
                        const defaultName = e.name || 'edited.png';
                        const defaultUri = vscode.Uri.file(path.join(path.dirname(document.uri.fsPath), defaultName));
                        const saveUri = await vscode.window.showSaveDialog({ defaultUri });
                        if (!saveUri) { return; }
                        const m = /^data:.*;base64,(.*)$/.exec(e.dataUrl);
                        if (!m) { vscode.window.showErrorMessage('Invalid image data'); return; }
                        const bytes = Buffer.from(m[1], 'base64');
                        await vscode.workspace.fs.writeFile(saveUri, bytes);
                        vscode.window.showInformationMessage(`Saved edited image to ${saveUri.fsPath}`);
                    } catch (err) {
                        outputChannel.appendLine(`Save failed: ${String(err)}`);
                        vscode.window.showErrorMessage(`Save failed: ${err}`);
                    }
                    return;
                case 'saveSettings':
                    try {
                        const dir = path.dirname(document.uri.fsPath);
                        const defaultUri = e.path ? vscode.Uri.file(e.path) : vscode.Uri.file(path.join(dir, 'SpriteEditor.Settings.json'));
                        const saveUri = await vscode.window.showSaveDialog({
                            defaultUri,
                            filters: { 'JSON files': ['json'] }
                        });
                        if (!saveUri) { return; }
                        const payload = JSON.stringify(e.data || {}, null, 2);
                        await vscode.workspace.fs.writeFile(saveUri, Buffer.from(payload, 'utf8'));
                        webviewPanel.webview.postMessage({ type: 'settingsSaved', path: saveUri.fsPath });
                    } catch (err) {
                        outputChannel.appendLine(`Failed to save settings: ${String(err)}`);
                        vscode.window.showErrorMessage(`Failed to save settings: ${err}`);
                    }
                    return;
                case 'loadSettings':
                    try {
                        let targetUri: vscode.Uri | undefined;
                        if (e.path) {
                            targetUri = vscode.Uri.file(e.path);
                        } else {
                            const chosen = await vscode.window.showOpenDialog({
                                canSelectMany: false,
                                canSelectFiles: true,
                                canSelectFolders: false,
                                filters: { 'JSON files': ['json'] }
                            });
                            targetUri = chosen?.[0];
                        }
                        if (!targetUri) { return; }
                        const bytes = await vscode.workspace.fs.readFile(targetUri);
                        const data = JSON.parse(Buffer.from(bytes).toString('utf8'));
                        webviewPanel.webview.postMessage({ type: 'settingsLoaded', path: targetUri.fsPath, data });
                    } catch (err) {
                        outputChannel.appendLine(`Failed to load settings: ${String(err)}`);
                        vscode.window.showErrorMessage(`Failed to load settings: ${err}`);
                    }
                    return;
                case 'deleteFrameRequest':
                    try {
                        const name = e.name || e.detail?.name;
                        const choice = await vscode.window.showWarningMessage(`Delete frame '${name}'?`, { modal: true }, 'Delete');
                        if (!choice) { return; }
                        const current = AtlasParserFactory.parse(document.getText(), originalFormat);
                        if (current.frames && current.frames[name]) {
                            delete current.frames[name];
                            await this.updateTextDocument(document, current, originalFormat);
                        }
                    } catch (err) {
                        outputChannel.appendLine(`Failed to delete frame: ${String(err)}`);
                        vscode.window.showErrorMessage(`Failed to delete frame: ${err}`);
                    }
                    return;
                case 'export':
                    this.exportDocument(document, e.format, e.template);
                    return;
                case 'imageLoadError':
                    try {
                        const msg = e.message || 'Failed to load sprite image.';
                        vscode.window.showErrorMessage(msg);
                    } catch (err) {
                        // ignore
                    }
                    return;
            }
        });

        updateWebview();
    }

    private getHtmlForWebview(webview: vscode.Webview): string {
        const scriptUri = webview.asWebviewUri(vscode.Uri.joinPath(
            this.context.extensionUri, 'webview', 'spriteEditor.js'));

        const nonce = getNonce();

        return `<!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${webview.cspSource} 'unsafe-inline'; img-src ${webview.cspSource} data:; script-src 'nonce-${nonce}';">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Sprite Atlas Editor</title>
            <style>
                body { 
                    margin: 0; 
                    padding: 0; 
                    font-family: var(--vscode-font-family); 
                    color: var(--vscode-foreground); 
                    background-color: var(--vscode-editor-background); 
                }
            </style>
        </head>
        <body>
            <script nonce="${nonce}" src="${scriptUri}"></script>
        </body>
        </html>`;
    }

    private updateTextDocument(document: vscode.TextDocument, data: SpriteAtlas, format: AtlasFormat = 'json') {
        const edit = new vscode.WorkspaceEdit();
        const content = AtlasParserFactory.convert(data, format);
        edit.replace(
            document.uri,
            new vscode.Range(0, 0, document.lineCount, 0),
            content
        );
        return vscode.workspace.applyEdit(edit);
    }

    private async exportDocument(document: vscode.TextDocument, format: string, template?: string) {
        try {
            const detectedFormat = AtlasParserFactory.detectFormat(document.uri.fsPath);
            const spriteData = AtlasParserFactory.parse(document.getText(), detectedFormat);
            
            let exportContent = '';
            let fileExtension = format;
            
            switch (format) {
                case 'json':
                    exportContent = AtlasParserFactory.convert(spriteData, 'json');
                    break;
                case 'plist':
                    exportContent = AtlasParserFactory.convert(spriteData, 'plist');
                    break;
                case 'libgdx':
                    exportContent = AtlasParserFactory.convert(spriteData, 'libgdx');
                    fileExtension = 'atlas';
                    break;
                case 'custom':
                    if (template) {
                        exportContent = TemplateEngine.applyTemplate(spriteData, template);
                        fileExtension = 'txt';
                    }
                    break;
            }

            if (exportContent) {
                const defaultUri = vscode.Uri.file(
                    document.uri.fsPath.replace(/\.(json|plist|atlas)$/, `.${fileExtension}`)
                );
                const uri = await vscode.window.showSaveDialog({
                    defaultUri,
                    filters: {
                        [`${format.toUpperCase()} files`]: [fileExtension]
                    }
                });

                if (uri) {
                    await vscode.workspace.fs.writeFile(uri, Buffer.from(exportContent, 'utf8'));
                    vscode.window.showInformationMessage(`Exported to ${uri.fsPath}`);
                }
            }
        } catch (error) {
            outputChannel.appendLine(`Export failed: ${String(error)}`);
            vscode.window.showErrorMessage(`Export failed: ${error}`);
        }
    }
}

export { AtlasFormat } from './parsers/atlasParserFactory';