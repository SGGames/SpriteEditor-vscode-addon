// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';
import { SpriteEditorProvider } from './spriteEditor';
import { outputChannel } from './output';
import { AtlasParserFactory } from './parsers/atlasParserFactory';
import { SpriteAtlas, SpriteFrame } from './types';
import { readImageDimensions } from './utils/imageUtils';
import * as path from 'path';
import * as fs from 'fs';
// Note: `sharp` is required dynamically where needed to avoid loading native
// modules at extension activation time (which can fail in some environments).

class SpriteAtlasSymbolProvider implements vscode.DocumentSymbolProvider {
	public async provideDocumentSymbols(document: vscode.TextDocument): Promise<vscode.DocumentSymbol[]> {
		try {
			const text = document.getText();
			const format = AtlasParserFactory.detectFormat(document.uri.fsPath);
			const atlas = AtlasParserFactory.parse(text, format);
			if (!atlas || !atlas.frames) { return []; }

			const frameSymbols: vscode.DocumentSymbol[] = [];
			const frameEntries = Object.entries(atlas.frames);
			for (const [name, frame] of frameEntries) {
				const nameRange = this.findFrameNameRange(document, text, name, format);
				const lineRange = document.lineAt(nameRange.start.line).range;
				const detail = `${frame.frame.w}x${frame.frame.h} @ ${frame.frame.x},${frame.frame.y}`;
				frameSymbols.push(new vscode.DocumentSymbol(name, detail, vscode.SymbolKind.Field, lineRange, nameRange));
			}

			if (!frameSymbols.length) { return []; }

			const symbols: vscode.DocumentSymbol[] = [];
			const framesRange = this.mergeRanges(frameSymbols.map(s => s.range));
			const framesNode = new vscode.DocumentSymbol(
				'frames',
				`${frameSymbols.length} sprite frame${frameSymbols.length === 1 ? '' : 's'}`,
				vscode.SymbolKind.Namespace,
				framesRange,
				frameSymbols[0].selectionRange
			);
			framesNode.children = frameSymbols;
			symbols.push(framesNode);

			const metaRange = this.findMetaRange(document, text, format);
			if (metaRange) {
				const metaNode = new vscode.DocumentSymbol('meta', '', vscode.SymbolKind.Object, metaRange, metaRange);
				if (atlas.meta?.image) {
					metaNode.children.push(new vscode.DocumentSymbol('image', atlas.meta.image, vscode.SymbolKind.String, metaRange, metaRange));
				}
				if (atlas.meta?.size) {
					metaNode.children.push(
						new vscode.DocumentSymbol(
							'size',
							`${atlas.meta.size.w}x${atlas.meta.size.h}`,
							vscode.SymbolKind.Array,
							metaRange,
							metaRange
						)
					);
				}
				symbols.push(metaNode);
			}

			return symbols;
		} catch (e) {
			return [];
		}
	}

	private findFrameNameRange(document: vscode.TextDocument, text: string, name: string, format: 'json' | 'plist' | 'libgdx'): vscode.Range {
		const escaped = this.escapeRegExp(name);
		const patterns: RegExp[] = [];

		if (format === 'json') {
			patterns.push(new RegExp(`"${escaped}"\\s*:`, 'm'));
		} else if (format === 'plist') {
			patterns.push(new RegExp(`<key>${escaped}<\\/key>`, 'm'));
		} else {
			patterns.push(new RegExp(`^${escaped}$`, 'm'));
		}

		patterns.push(new RegExp(escaped, 'm'));

		for (const pattern of patterns) {
			const match = pattern.exec(text);
			if (match && typeof match.index === 'number') {
				const matchText = match[0] || '';
				let offsetInMatch = 0;
				if (format === 'json' && matchText.startsWith('"')) {
					offsetInMatch = 1;
				}
				const startOffset = match.index + offsetInMatch;
				const start = document.positionAt(startOffset);
				const end = new vscode.Position(start.line, Math.min(document.lineAt(start.line).text.length, start.character + name.length));
				return new vscode.Range(start, end);
			}
		}

		const fallback = new vscode.Position(0, 0);
		return new vscode.Range(fallback, fallback);
	}

	private findMetaRange(document: vscode.TextDocument, text: string, format: 'json' | 'plist' | 'libgdx'): vscode.Range | undefined {
		const candidates = format === 'plist'
			? [/<key>metadata<\/key>/m]
			: format === 'libgdx'
				? [/^size:/m]
				: [/"meta"\s*:/m];

		for (const pattern of candidates) {
			const match = pattern.exec(text);
			if (match && typeof match.index === 'number') {
				const pos = document.positionAt(match.index);
				return document.lineAt(pos.line).range;
			}
		}

		return undefined;
	}

	private mergeRanges(ranges: vscode.Range[]): vscode.Range {
		const sorted = ranges.slice().sort((a, b) => a.start.compareTo(b.start));
		const start = sorted[0].start;
		const end = sorted[sorted.length - 1].end;
		return new vscode.Range(start, end);
	}

	private escapeRegExp(value: string): string {
		return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
	}
}
// ── Atlas sidebar tree view ──────────────────────────────────────────────────

type AtlasItemKind = 'framesGroup' | 'frame' | 'meta' | 'metaProp';

class AtlasTreeItem extends vscode.TreeItem {
	constructor(
		label: string,
		collapsibleState: vscode.TreeItemCollapsibleState,
		public readonly kind: AtlasItemKind,
		description?: string
	) {
		super(label, collapsibleState);
		this.description = description ?? '';
		this.contextValue = kind;
		const icons: Record<AtlasItemKind, string> = {
			framesGroup: 'symbol-namespace',
			frame: 'symbol-field',
			meta: 'info',
			metaProp: 'symbol-string',
		};
		this.iconPath = new vscode.ThemeIcon(icons[kind]);
	}
}

class AtlasOutlineProvider implements vscode.TreeDataProvider<AtlasTreeItem> {
	private readonly _onDidChangeTreeData =
		new vscode.EventEmitter<AtlasTreeItem | undefined | null | void>();
	readonly onDidChangeTreeData = this._onDidChangeTreeData.event;

	private currentAtlas: SpriteAtlas | null = null;

	update(atlas: SpriteAtlas | null): void {
		this.currentAtlas = atlas;
		this._onDidChangeTreeData.fire();
	}

	getTreeItem(element: AtlasTreeItem): vscode.TreeItem { return element; }

	getChildren(element?: AtlasTreeItem): AtlasTreeItem[] {
		if (!this.currentAtlas) { return []; }

		if (!element) {
			const count = this.currentAtlas.frames ? Object.keys(this.currentAtlas.frames).length : 0;
			return [
				new AtlasTreeItem(
					'frames',
					count > 0 ? vscode.TreeItemCollapsibleState.Expanded : vscode.TreeItemCollapsibleState.None,
					'framesGroup',
					`${count} frame${count !== 1 ? 's' : ''}`
				),
				new AtlasTreeItem('meta', vscode.TreeItemCollapsibleState.Collapsed, 'meta'),
			];
		}

		if (element.kind === 'framesGroup' && this.currentAtlas.frames) {
			return (Object.entries(this.currentAtlas.frames) as [string, SpriteFrame][]).map(([name, frame]) => {
				const item = new AtlasTreeItem(
					name,
					vscode.TreeItemCollapsibleState.None,
					'frame',
					`${frame.frame.w}\u00d7${frame.frame.h}`
				);
				item.tooltip = new vscode.MarkdownString(
					`**${name}**\n\nx\u2009=\u2009${frame.frame.x}, y\u2009=\u2009${frame.frame.y}\n\nw\u2009=\u2009${frame.frame.w}, h\u2009=\u2009${frame.frame.h}`
				);
				return item;
			});
		}

		if (element.kind === 'meta' && this.currentAtlas.meta) {
			const meta = this.currentAtlas.meta;
			const items: AtlasTreeItem[] = [];
			if (meta.image) { items.push(new AtlasTreeItem('image', vscode.TreeItemCollapsibleState.None, 'metaProp', meta.image)); }
			if (meta.size) { items.push(new AtlasTreeItem('size', vscode.TreeItemCollapsibleState.None, 'metaProp', `${meta.size.w}\u00d7${meta.size.h}`)); }
			if (meta.scale) { items.push(new AtlasTreeItem('scale', vscode.TreeItemCollapsibleState.None, 'metaProp', String(meta.scale))); }
			return items;
		}

		return [];
	}
}
// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {

	// Use the console to output diagnostic information (console.log) and errors (console.error)
	// This line of code will only be executed once when your extension is activated
	console.log('Congratulations, your extension "sggspriteeditor" is now active!');
	context.subscriptions.push(outputChannel);

	// Register the custom editor provider
	const provider = new SpriteEditorProvider(context);
	const registration = vscode.window.registerCustomEditorProvider(
		'sggspriteeditor.spriteAtlas',
		provider,
		{
			webviewOptions: {
				retainContextWhenHidden: true
			}
		}
	);
	context.subscriptions.push(registration);

	// Register the command to open with sprite editor
	const openWithSpriteEditor = vscode.commands.registerCommand('sggspriteeditor.openWithSpriteEditor', (uri: vscode.Uri) => {
		try {
			if (!uri || !uri.fsPath) { return; }
			const ext = path.extname(uri.fsPath).toLowerCase();
			// Only allow opening known atlas/text formats with the custom editor
			const allowed = ['.json', '.plist', '.atlas'];
			if (!allowed.includes(ext)) {
				vscode.window.showWarningMessage('Open with Sprite Editor is intended for atlas files (JSON/PLIST). Please open image files normally or use Image Tools.');
				return;
			}
			vscode.commands.executeCommand('vscode.openWith', uri, 'sggspriteeditor.spriteAtlas');
		} catch (err) {
			outputChannel.appendLine(`openWithSpriteEditor failed: ${String(err)}`);
		}
	});
	context.subscriptions.push(openWithSpriteEditor);

	// Batch image processing (from explorer folder context)
	const batchCmd = vscode.commands.registerCommand('sggspriteeditor.batchImageProcess', async (uri: vscode.Uri) => {
		try {
			const folder = uri && uri.fsPath ? uri.fsPath : await vscode.window.showOpenDialog({ canSelectFolders: true, canSelectFiles: false, canSelectMany: false }).then(r=>r && r[0]?.fsPath);
			if (!folder) { return; }
			// Ask action
			const action = await vscode.window.showQuickPick(['Convert', 'Resize'], { placeHolder: 'Choose action' });
			if (!action) { return; }
			let targetFormat: string | undefined;
			let resizeOption: string | undefined;
			if (action === 'Convert') {
				targetFormat = await vscode.window.showQuickPick(['png','jpg','webp'], { placeHolder: 'Target format' });
				if (!targetFormat) { return; }
			} else {
				resizeOption = await vscode.window.showQuickPick(['25%','50%','75%','Custom'], { placeHolder: 'Resize preset' });
				if (!resizeOption) { return; }
			}
			const recursivePick = await vscode.window.showQuickPick(['Yes','No'], { placeHolder: 'Process subfolders recursively?' });
			const recursive = recursivePick === 'Yes';
			// filter by extension
			const filterPick = await vscode.window.showQuickPick(['All images','PNG only','JPG only'], { placeHolder: 'Filter files' });
			// collect files
			const exts = filterPick === 'PNG only' ? ['.png'] : filterPick === 'JPG only' ? ['.jpg','.jpeg'] : ['.png','.jpg','.jpeg','.webp'];
			const files: string[] = [];
			async function collect(dir: string) {
				const entries = await fs.promises.readdir(dir, { withFileTypes: true });
				for (const e of entries) {
					const p = path.join(dir, e.name);
					if (e.isDirectory()) {
						if (recursive) { await collect(p); }
					} else {
						if (exts.includes(path.extname(e.name).toLowerCase())) { files.push(p); }
					}
				}
			}
			await collect(folder);
			if (!files.length) { vscode.window.showInformationMessage('No matching image files found'); return; }
			const outFolder = path.join(folder, 'processed');
			await fs.promises.mkdir(outFolder, { recursive: true });
			const start = Date.now();
			let processed = 0; let bytesBefore = 0; let bytesAfter = 0;
			const errors: Array<{file:string, error:any}> = [];
			let Jimp: any;
			try { Jimp = require('jimp'); } catch (err) { outputChannel.appendLine('Jimp not available: ' + String(err)); vscode.window.showErrorMessage('The "jimp" module is not available. Install dependencies to use batch image processing.'); return; }
			await vscode.window.withProgress({ location: vscode.ProgressLocation.Notification, title: 'Batch image processing', cancellable: true }, async (progress, token) => {
				let cancelled = false;
				token.onCancellationRequested(() => { cancelled = true; });
				const total = files.length;
				let done = 0;
				for (const fpath of files) {
					if (cancelled) { break; }
					const rel = path.relative(folder, fpath);
					const outPathBase = path.join(outFolder, rel);
					try {
						const stat = await fs.promises.stat(fpath);
						bytesBefore += stat.size;
						const jimg = await Jimp.read(fpath);
						// ensure out dir exists
						await fs.promises.mkdir(path.dirname(outPathBase), { recursive: true });
						if (action === 'Resize') {
							if (resizeOption && resizeOption !== 'Custom') {
								const factor = parseInt(resizeOption.replace('%',''))/100;
								const w = Math.max(1, Math.round((jimg.bitmap.width||0) * factor));
								const h = Math.max(1, Math.round((jimg.bitmap.height||0) * factor));
								await jimg.clone().resize(w, h).writeAsync(outPathBase);
								const outStat = await fs.promises.stat(outPathBase);
								bytesAfter += outStat.size;
								processed++;
							} else {
								// Custom resize not implemented in batch UI yet
								await jimg.clone().writeAsync(outPathBase);
								const outStat = await fs.promises.stat(outPathBase);
								bytesAfter += outStat.size;
								processed++;
							}
						} else if (action === 'Convert') {
							const ext = (targetFormat || 'png').toLowerCase();
							const outName = path.basename(outPathBase, path.extname(outPathBase)) + '.' + ext;
							const outPath = path.join(path.dirname(outPathBase), outName);
							const cloned = jimg.clone();
							switch (ext) {
								case 'png': await cloned.writeAsync(outPath); break;
								case 'jpg': await cloned.quality(90).writeAsync(outPath); break;
								case 'webp': try { await cloned.quality(90).writeAsync(outPath); } catch(err){ /* webp may not be supported */ await cloned.writeAsync(outPath); } break;
							}
							const outStat = await fs.promises.stat(outPath);
							bytesAfter += outStat.size;
							processed++;
						}
					} catch (err) {
						errors.push({ file: fpath, error: String(err) });
					}
					done++;
					progress.report({ message: `${done}/${total} files`, increment: 100/total });
				}
			});
			const elapsed = (Date.now() - start)/1000;
			const saved = bytesBefore - bytesAfter;
			let summary = `Processed ${processed} files, saved ${Math.round(saved/1024)} KB in ${elapsed.toFixed(1)}s (output: ${outFolder})`;
			if (errors.length) {
				summary += ` — ${errors.length} errors`;
				vscode.window.showErrorMessage(`${errors.length} errors occurred during batch processing. See 'SpriteEditor' output for details.`);
				for (const er of errors) {
					outputChannel.appendLine(`Batch error: ${er.file} -> ${er.error}`);
				}
			}
			vscode.window.showInformationMessage(summary);
		} catch (err) {
			vscode.window.showErrorMessage(`Batch processing failed: ${err}`);
		}
	});
	context.subscriptions.push(batchCmd);

	// Register DocumentSymbol provider so the built-in Outline view shows atlas structure
	// (works when file is open as a regular text editor)
	const symbolProvider = new SpriteAtlasSymbolProvider();
	context.subscriptions.push(vscode.languages.registerDocumentSymbolProvider(
		[
			{ pattern: '**/*.atlas.json' },
			{ pattern: '**/*.plist' },
			{ pattern: '**/*.atlas.plist' },
			{ pattern: '**/*.atlas' }
		],
		symbolProvider
	));

	// ── Atlas sidebar tree view (works with custom editor + text editor) ───────
	const atlasOutlineProvider = new AtlasOutlineProvider();
	context.subscriptions.push(
		vscode.window.registerTreeDataProvider('sggspriteeditor.atlasOutline', atlasOutlineProvider)
	);

	const ATLAS_SUFFIXES = ['.atlas.json', '.plist', '.atlas.plist', '.atlas'];
	function isAtlasPath(fsPath: string): boolean {
		const lower = fsPath.toLowerCase();
		return ATLAS_SUFFIXES.some(s => lower.endsWith(s));
	}

	function refreshAtlasOutline(): void {
		try {
			const activeTab = vscode.window.tabGroups.activeTabGroup?.activeTab;
			if (!activeTab) { atlasOutlineProvider.update(null); return; }

			let uri: vscode.Uri | undefined;
			const input = activeTab.input;
			if (input instanceof vscode.TabInputCustom && input.viewType === 'sggspriteeditor.spriteAtlas') {
				uri = input.uri;
			} else if (input instanceof vscode.TabInputText && isAtlasPath(input.uri.fsPath)) {
				uri = input.uri;
			}

			if (!uri) { atlasOutlineProvider.update(null); return; }

			const targetUri = uri;
			const doc = vscode.workspace.textDocuments.find(d => d.uri.toString() === targetUri.toString());
			if (doc) {
				const fmt = AtlasParserFactory.detectFormat(targetUri.fsPath);
				atlasOutlineProvider.update(AtlasParserFactory.parse(doc.getText(), fmt));
			} else {
				vscode.workspace.openTextDocument(targetUri).then(
					d => {
						const fmt = AtlasParserFactory.detectFormat(targetUri.fsPath);
						atlasOutlineProvider.update(AtlasParserFactory.parse(d.getText(), fmt));
					},
					() => atlasOutlineProvider.update(null)
				);
			}
		} catch {
			atlasOutlineProvider.update(null);
		}
	}

	context.subscriptions.push(vscode.window.tabGroups.onDidChangeTabs(() => refreshAtlasOutline()));
	context.subscriptions.push(
		vscode.workspace.onDidChangeTextDocument(e => {
			const activeTab = vscode.window.tabGroups.activeTabGroup?.activeTab;
			const input = activeTab?.input;
			const activeUri =
				input instanceof vscode.TabInputCustom ? input.uri :
				input instanceof vscode.TabInputText ? input.uri : undefined;
			if (activeUri?.toString() === e.document.uri.toString()) {
				refreshAtlasOutline();
			}
		})
	);

	refreshAtlasOutline();

	// ── Generate/Open SpriteEditor from image file ───────────────────────────
	const generateOrOpenCmd = vscode.commands.registerCommand(
		'sggspriteeditor.generateOrOpenSpritesheet',
		async (uri: vscode.Uri) => {
			try {
				if (!uri?.fsPath) { return; }

				const dir = path.dirname(uri.fsPath);
				const base = path.basename(uri.fsPath, path.extname(uri.fsPath));
				const imageName = path.basename(uri.fsPath);

				// Candidate atlas file paths to look for (in priority order)
				const candidates = [
					path.join(dir, base + '.atlas.json'),
					path.join(dir, base + '.atlas'),
					path.join(dir, base + '.plist'),
					path.join(dir, base + '.atlas.plist'),
				];

				let atlasPath: string | undefined;
				for (const c of candidates) {
					try {
						await vscode.workspace.fs.stat(vscode.Uri.file(c));
						atlasPath = c;
						break;
					} catch { /* not found, try next */ }
				}

				const dims = await readImageDimensions(uri.fsPath);

				if (!atlasPath) {
					// No existing atlas – create an empty one with correct image dimensions
					atlasPath = path.join(dir, base + '.atlas.json');
					const emptyAtlas = {
						frames: {},
						meta: {
							app: 'Sgg-SpriteEditor',
							image: imageName,
							size: { w: dims.w, h: dims.h },
							scale: '1'
						}
					};
					const content = Buffer.from(JSON.stringify(emptyAtlas, null, 2), 'utf8');
					await vscode.workspace.fs.writeFile(vscode.Uri.file(atlasPath), content);
					vscode.window.showInformationMessage(`Created new spritesheet: ${path.basename(atlasPath)} (${dims.w}×${dims.h})`);
				} else if (dims.w > 0 && dims.h > 0 && atlasPath.endsWith('.json')) {
					// Existing JSON atlas – patch meta.size if wrong or missing
					try {
						const raw = await fs.promises.readFile(atlasPath, 'utf8');
						const parsed = JSON.parse(raw);
						const sz = parsed?.meta?.size;
						if (!sz || sz.w !== dims.w || sz.h !== dims.h) {
							if (!parsed.meta) { parsed.meta = {}; }
							parsed.meta.size = { w: dims.w, h: dims.h };
							if (!parsed.meta.image) { parsed.meta.image = imageName; }
							await fs.promises.writeFile(atlasPath, JSON.stringify(parsed, null, 2), 'utf8');
						}
					} catch { /* if patching fails, open anyway */ }
				}

				if (!atlasPath) {
					vscode.window.showErrorMessage('Could not resolve or create an atlas file for this image.');
					return;
				}

				await vscode.commands.executeCommand(
					'vscode.openWith',
					vscode.Uri.file(atlasPath),
					'sggspriteeditor.spriteAtlas'
				);
			} catch (err) {
				outputChannel.appendLine(`generateOrOpenSpritesheet failed: ${String(err)}`);
				vscode.window.showErrorMessage(`Sprite Editor: ${err}`);
			}
		}
	);
	context.subscriptions.push(generateOrOpenCmd);
}

// This method is called when your extension is deactivated
export function deactivate() {}
