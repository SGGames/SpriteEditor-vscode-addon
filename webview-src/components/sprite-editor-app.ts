import { LitElement, html, css, nothing } from 'lit';
import './editor-toolbar';
import './outline-panel';
import './properties-panel';
import './sprite-canvas';
import './image-editor';
import './dialogs/export-dialog';
import './dialogs/scale-dialog';
import './dialogs/help-dialog';
import './dialogs/unpack-dialog';
import './dialogs/split-dialog';
import './dialogs/settings-dialog';
import './dialogs/convert-dialog';
import './dialogs/resize-dialog';
import './dialogs/edit-dialog';
import './dialogs/chroma-key-dialog';
import './dialogs/batch-rename-dialog';

declare const acquireVsCodeApi: any;

export class SpriteEditorApp extends LitElement {
  static styles = css`
    :host { display:block; height:100%; box-sizing:border-box; }
    #app { height:100%; display:flex; flex-direction:column; min-height:0; }
    editor-toolbar {
      flex: 0 0 auto;
      position: sticky;
      top: 0;
      z-index: 40;
      background: var(--vscode-toolbar-background, var(--vscode-editor-background));
    }
    /* Editor container fills remaining space (no document scrollbar) */
    #editor-container { flex:1 1 auto; display:flex; min-height:0; }
    .sidebar {
      display: flex;
      flex-direction: column;
      min-height: 0;
      background: color-mix(in srgb, var(--vscode-sideBar-background, var(--vscode-editor-background)) 88%, white 12%);
      overflow: hidden;
    }
    .sidebar.left {
      border-right: 1px solid var(--vscode-editorGroup-border);
      box-shadow: inset -1px 0 0 rgba(0,0,0,0.03);
    }
    .sidebar.right {
      border-left: 1px solid var(--vscode-editorGroup-border);
      box-shadow: inset 1px 0 0 rgba(0,0,0,0.03);
    }
    .sidebar.collapsed {
      flex: 0 0 34px !important;
      width: 34px !important;
    }
    .sidebar-header {
      flex: 0 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 8px 6px;
      border-bottom: 1px solid var(--vscode-editorWidget-border);
      background: color-mix(in srgb, var(--vscode-sideBar-background, var(--vscode-editor-background)) 92%, black 8%);
    }
    .sidebar.collapsed .sidebar-header {
      padding: 8px 4px;
      justify-content: center;
    }
    .sidebar-title {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--vscode-descriptionForeground);
      white-space: nowrap;
    }
    .sidebar-toggle {
      width: 24px;
      height: 24px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 1px solid transparent;
      border-radius: 6px;
      background: transparent;
      color: var(--vscode-foreground);
      cursor: pointer;
      padding: 0;
    }
    .sidebar-toggle:hover {
      background: rgba(127,127,127,0.14);
      border-color: var(--vscode-editorWidget-border);
    }
    .sidebar-content {
      flex: 1 1 auto;
      min-height: 0;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }
    .right-stack {
      flex: 1 1 auto;
      min-height: 0;
      overflow: auto;
      display: flex;
      flex-direction: column;
    }
    .splitter {
      flex: 0 0 6px;
      cursor: col-resize;
      position: relative;
      background: transparent;
    }
    .splitter::before {
      content: '';
      position: absolute;
      inset: 0 2px;
      background: transparent;
      transition: background 120ms ease;
    }
    .splitter:hover::before,
    .splitter.active::before {
      background: rgba(0,122,204,0.28);
    }
    .splitter.disabled {
      cursor: default;
      pointer-events: none;
    }
    .canvas-container { flex:1 1 auto; min-width:0; min-height:0; overflow:auto; }
    sprite-canvas { display:block; width:100%; height:auto; }
    outline-panel,
    properties-panel { width: 100%; }
  `;

  private vscode = acquireVsCodeApi();
  private spriteData: any = null;
  private imageUri?: string;
  private selectedName?: string | null = null;
  private selectedFrame: any = null;
  private selectedNames: string[] = [];

  private scaleDialogOpen: boolean = false;
  private metaImageW: number = 0;
  private metaImageH: number = 0;
  private pngImageW: number = 0;
  private pngImageH: number = 0;
  private unpackDialogOpen: boolean = false;
  private unpackFolder?: string;

  private history: string[] = [];
  private historyIndex: number = -1;
  private rectangleSelectEnabled: boolean = false;
  private handMode: boolean = false;
  private transformMode: boolean = false;
  private guidelineToolMode: boolean = false;
  private guidelineAddMode: 'x' | 'y' | 'both' = 'both';
  private exportDialogOpen: boolean = false;
  private exportFormat: string = 'json';
  private helpDialogOpen: boolean = false;
  private createMode: boolean = false;
  private createPattern: string = 'frame_<auto_inc>';
  private createAutoInc: number = 0;
  private chromaKeyDialogOpen: boolean = false;
  private settingsDialogOpen: boolean = false;
  private settingsPath: string = '';
  private showGuideline: boolean = true;
  private showGrid: boolean = true;
  private gridSize: number = 20;
  private backgroundColor: string = '#1e1e1e';
  private undoMaxSteps: number = 50;
  private clearGuidelinesNonce: number = 0;
  private splitDialogOpen: boolean = false;
  private convertDialogOpen: boolean = false;
  private resizeDialogOpen: boolean = false;
  private editDialogOpen: boolean = false;
  private batchRenameDialogOpen: boolean = false;
  private outlineSearchText: string = '';
  private leftPanelWidth: number = 240;
  private rightPanelWidth: number = 340;
  private leftPanelCollapsed: boolean = false;
  private rightPanelCollapsed: boolean = false;
  private resizingSide: 'left' | 'right' | null = null;
  private resizeStartX: number = 0;
  private resizeStartWidth: number = 0;
  private zoomLevel: number = 1.0;

    constructor() {
    super();
    window.addEventListener('message', this.onMessage.bind(this));
    window.addEventListener('keydown', (ev: KeyboardEvent) => {
      if ((ev.ctrlKey || ev.metaKey) && ev.key === 's') { ev.preventDefault(); this.onSave(); }
      if (ev.ctrlKey || ev.metaKey) {
        if (ev.key === '=' || ev.key === '+') { ev.preventDefault(); this.onZoomIn(); }
        else if (ev.key === '-') { ev.preventDefault(); this.onZoomOut(); }
        else if (ev.key === '0') { ev.preventDefault(); this.onZoomReset(); }
      }
    });
    window.addEventListener('mousemove', (ev: MouseEvent) => this.onGlobalMouseMove(ev));
    window.addEventListener('mouseup', () => this.onGlobalMouseUp());
    window.addEventListener('open-chroma-key', () => { this.chromaKeyDialogOpen = true; this.requestUpdate(); });
  }

  private onOutlineSearch(e: InputEvent) {
    this.outlineSearchText = (e.target as HTMLInputElement).value;
    this.requestUpdate();
  }

  private onModeToggle() {
    this.handMode = !this.handMode;
    if (this.handMode) { this.createMode = false; this.transformMode = false; this.guidelineToolMode = false; }
    this.requestUpdate();
  }

  private onZoomIn() { this.zoomLevel = Math.min(4.0, this.zoomLevel * 1.25); this.requestUpdate(); }
  private onZoomOut() { this.zoomLevel = Math.max(0.1, this.zoomLevel / 1.25); this.requestUpdate(); }
  private onZoomReset() { this.zoomLevel = 1.0; this.requestUpdate(); }
  private onZoomChange(e: CustomEvent) { this.zoomLevel = e.detail; this.requestUpdate(); }
  private onZoomFit() {
    const container = this.shadowRoot?.querySelector('.canvas-container') as HTMLElement;
    const imgW = this.pngImageW || this.metaImageW;
    const imgH = this.pngImageH || this.metaImageH;
    if (!container || !imgW || !imgH) { return; }
    const sx = (container.clientWidth - 20) / imgW;
    const sy = (container.clientHeight - 20) / imgH;
    this.zoomLevel = Math.max(0.1, Math.min(4.0, Math.min(sx, sy)));
    this.requestUpdate();
  }

  render() {
    return html`
      <div id="app">
        <editor-toolbar .multiCount=${this.selectedNames.length} .rectangleSelectEnabled=${this.rectangleSelectEnabled} .handMode=${this.handMode} .transformMode=${this.transformMode} .guidelineToolMode=${this.guidelineToolMode} .guidelineAddMode=${this.guidelineAddMode} .createMode=${this.createMode} @toggle-rect-select=${() => this.onToggleRectSelect()} @toggle-transform-mode=${() => this.onToggleTransformMode()} @toggle-guideline-tool=${() => this.onToggleGuidelineTool()} @set-guideline-add-mode=${(e: any) => { this.guidelineAddMode = e.detail; this.requestUpdate(); }} @toggle-create-mode=${() => this.onToggleCreateMode()} @save=${() => this.onSave()} @add-frame="${this.onAddFrame}" @delete-frame="${this.onDeleteFrame}" @duplicate-frame="${this.onDuplicateFrame}" @undo="${this.onUndo}" @redo="${this.onRedo}" @align=${(e: any) => this.onAlign(e)} @open-export-dialog=${() => this.onOpenExportDialog()} @open-unpack-dialog=${() => this.onOpenUnpackDialog()} @open-split-dialog=${() => this.onOpenSplitDialog()} @open-convert-dialog=${() => this.onOpenConvertDialog()} @open-resize-dialog=${() => this.onOpenResizeDialog()} @open-edit-dialog=${() => this.onOpenEditDialog()} @open-batch-rename=${() => { this.batchRenameDialogOpen = true; this.requestUpdate(); }} @open-settings=${() => this.onOpenSettingsDialog()} @open-help=${() => { this.helpDialogOpen = true; this.requestUpdate(); }} @scale-to-png=${() => this.onOpenScaleDialog()} @select-all=${() => this.onSelectAll()} @deselect-all=${() => this.onDeselectAll()} @mode-toggle=${() => this.onModeToggle()} .zoom=${this.zoomLevel} @zoom-in=${() => this.onZoomIn()} @zoom-out=${() => this.onZoomOut()} @zoom-reset=${() => this.onZoomReset()} @zoom-fit=${() => this.onZoomFit()}></editor-toolbar>
        <div id="editor-container">
          <div class="sidebar left ${this.leftPanelCollapsed ? 'collapsed' : ''}" style="flex: 0 0 ${this.leftPanelCollapsed ? 34 : this.leftPanelWidth}px;">
            <div class="sidebar-header">
              ${this.leftPanelCollapsed ? nothing : html`<span class="sidebar-title">File Structure</span>`}
              <button class="sidebar-toggle" title="${this.leftPanelCollapsed ? 'Show frames panel' : 'Hide frames panel'}" @click=${() => this.toggleLeftPanel()}>
                ${this.leftPanelCollapsed ? '»' : '«'}
              </button>
            </div>
            ${this.leftPanelCollapsed ? nothing : html`
              <div style="padding: 4px 8px; border-bottom: 1px solid var(--vscode-editorWidget-border);">
                <input type="search" placeholder="Search frames..." .value=${this.outlineSearchText} @input=${this.onOutlineSearch} style="width: 100%; box-sizing: border-box;">
              </div>
              <div class="sidebar-content">
                <outline-panel .frames=${this.spriteData?.frames || {}} .selectedName=${this.selectedName} .selectedNames=${this.selectedNames} .searchText=${this.outlineSearchText} @select-frame=${this.onOutlineSelect} @rename-frame=${this.onOutlineRename} @delete-frame=${(e: any) => this.onDeleteFromOutline(e)} @toggle-lock=${(e:any)=>this.onToggleLock(e)} @toggle-visibility=${(e:any)=>this.onToggleVisibility(e)}></outline-panel>
              </div>
            `}
          </div>
          <div class="splitter ${this.leftPanelCollapsed ? 'disabled' : ''} ${this.resizingSide === 'left' ? 'active' : ''}" @mousedown=${(e: MouseEvent) => this.onResizeStart('left', e)}></div>
          
          <div class="canvas-container">
            <sprite-canvas .data=${this.spriteData} .imageUri=${this.imageUri} .selectedName=${this.selectedName} .selectedNames=${this.selectedNames} .rectangleSelectEnabled=${this.rectangleSelectEnabled} .createMode=${this.createMode} .transformMode=${this.transformMode} .guidelineToolMode=${this.guidelineToolMode} .guidelineAddMode=${this.guidelineAddMode} .showGrid=${this.showGrid} .gridSize=${this.gridSize} .backgroundColor=${this.backgroundColor} .showGuideline=${this.showGuideline} .clearGuidelinesNonce=${this.clearGuidelinesNonce} @select-frame=${this.onCanvasSelect} @hover-frame=${(e: any) => { this.handleHover(e.detail); }} @apply-frame=${this.onApplyFrame} @create-frame=${(e: any) => this.onCreateFrame(e)} .zoom=${this.zoomLevel} @zoom-change=${(e: any) => this.onZoomChange(e)}></sprite-canvas>
          </div>
          <div class="splitter ${this.rightPanelCollapsed ? 'disabled' : ''} ${this.resizingSide === 'right' ? 'active' : ''}" @mousedown=${(e: MouseEvent) => this.onResizeStart('right', e)}></div>
          <div class="sidebar right ${this.rightPanelCollapsed ? 'collapsed' : ''}" style="flex: 0 0 ${this.rightPanelCollapsed ? 34 : this.rightPanelWidth}px;">
            <div class="sidebar-header">
              <button class="sidebar-toggle" title="${this.rightPanelCollapsed ? 'Show inspector panel' : 'Hide inspector panel'}" @click=${() => this.toggleRightPanel()}>
                ${this.rightPanelCollapsed ? '«' : '»'}
              </button>
              ${this.rightPanelCollapsed ? nothing : html`<span class="sidebar-title">Inspector</span>`}
            </div>
            ${this.rightPanelCollapsed ? nothing : html`
              <div class="sidebar-content right-stack">
                <properties-panel .frame=${this.selectedFrame} .frames=${this.spriteData?.frames || {}} .selectedNames=${this.selectedNames} .imageUri=${this.imageUri} .imageWidth=${this.pngImageW} .imageHeight=${this.pngImageH} .createMode=${this.createMode} .createPattern=${this.createPattern} @apply-frame=${this.onApplyFrame} @update-create-pattern=${(e: any) => { this.createPattern = e.detail; this.requestUpdate(); }}></properties-panel>
              </div>
            `}
          </div>
        </div>
        <export-dialog .open=${this.exportDialogOpen} .format=${this.exportFormat}
          @dialog-close=${() => { this.exportDialogOpen = false; this.requestUpdate(); }}
          @export-save=${(e: any) => { this.exportFormat = e.detail; this.vscode.postMessage({ type: 'export', format: e.detail }); this.exportDialogOpen = false; this.requestUpdate(); }}
        ></export-dialog>
        <scale-dialog .open=${this.scaleDialogOpen} .metaW=${this.metaImageW} .metaH=${this.metaImageH} .pngW=${this.pngImageW} .pngH=${this.pngImageH}
          @dialog-close=${() => { this.scaleDialogOpen = false; this.requestUpdate(); }}
          @scale-apply=${(e: any) => this.onScaleApply(e.detail)}
        ></scale-dialog>
        <help-dialog .open=${this.helpDialogOpen}
          @dialog-close=${() => { this.helpDialogOpen = false; this.requestUpdate(); }}
        ></help-dialog>
        <unpack-dialog .open=${this.unpackDialogOpen} .folderUri=${this.unpackFolder || ''}
          @dialog-close=${() => { this.unpackDialogOpen = false; this.requestUpdate(); }}
          @pick-folder=${() => this.vscode.postMessage({ type: 'pickFolder' })}
          @unpack-confirm=${(e: any) => this.onUnpackConfirm(e.detail)}
        ></unpack-dialog>
        <split-dialog .open=${this.splitDialogOpen}
          @dialog-close=${() => { this.splitDialogOpen = false; this.requestUpdate(); }}
          @split-apply=${(e: any) => this.onSplitApply(e.detail)}
        ></split-dialog>
        <settings-dialog .open=${this.settingsDialogOpen}
          .exportFormat=${this.exportFormat}
          .showGuideline=${this.showGuideline} .showGrid=${this.showGrid}
          .gridSize=${this.gridSize} .backgroundColor=${this.backgroundColor} .undoMaxSteps=${this.undoMaxSteps}
          @dialog-close=${() => { this.settingsDialogOpen = false; this.requestUpdate(); }}
          @settings-change=${(e: any) => { const {key, value} = e.detail; (this as any)[key] = value; this.requestUpdate(); }}
          @load-defaults=${() => this.onSettingsLoadDefaults()}
          @save-defaults=${() => this.onSettingsSaveDefaults()}
          @load-file=${(e: any) => {
            if (e.detail) {
              this.settingsPath = e.detail;
            }
            this.vscode.postMessage({ type: 'loadSettings', path: this.settingsPath });
          }}
          @save-file=${(e: any) => {
            if (e.detail) {
              this.settingsPath = e.detail;
            }
            this.vscode.postMessage({ type: 'saveSettings', path: this.settingsPath, data: this.currentSettings() });
          }}
          @clear-guidelines=${() => this.onClearAllGuidelines()}
        ></settings-dialog>
        <convert-dialog .open=${this.convertDialogOpen}
          @dialog-close=${() => { this.convertDialogOpen = false; this.requestUpdate(); }}
          @convert-apply=${(e: any) => { this.vscode.postMessage({ type: 'convertImage', format: e.detail, uri: this.imageUri, name: this.spriteData?.meta?.image || '' }); this.convertDialogOpen = false; this.requestUpdate(); }}
        ></convert-dialog>
        <resize-dialog .open=${this.resizeDialogOpen}
          @dialog-close=${() => { this.resizeDialogOpen = false; this.requestUpdate(); }}
          @resize-apply=${(e: any) => this.onResizeApply(e.detail)}
        ></resize-dialog>
        <edit-dialog .open=${this.editDialogOpen}
          @dialog-close=${() => { this.editDialogOpen = false; this.requestUpdate(); }}
          @open-image-editor=${() => { window.dispatchEvent(new CustomEvent('open-image-editor', { detail: { uri: this.imageUri, name: this.spriteData?.meta?.image || '' } })); this.editDialogOpen = false; this.requestUpdate(); }}
          @open-convert-dialog=${() => { this.editDialogOpen = false; this.convertDialogOpen = true; this.requestUpdate(); }}
          @open-resize-dialog=${() => { this.editDialogOpen = false; this.resizeDialogOpen = true; this.requestUpdate(); }}
          @open-chroma-key=${() => { this.editDialogOpen = false; this.chromaKeyDialogOpen = true; this.requestUpdate(); }}
        ></edit-dialog>
        <batch-rename-dialog .open=${this.batchRenameDialogOpen} .count=${this.selectedNames.length}
          @dialog-close=${() => { this.batchRenameDialogOpen = false; this.requestUpdate(); }}
          @batch-rename-apply=${(e: any) => this.onBatchRenameApply(e.detail)}
        ></batch-rename-dialog>
        <image-editor></image-editor>
      </div>
      <chroma-key-dialog .open=${this.chromaKeyDialogOpen}
        .imageUri=${this.imageUri || ''} .imageName=${this.spriteData?.meta?.image || ''}
        @dialog-close=${() => { this.chromaKeyDialogOpen = false; this.requestUpdate(); }}
        @chroma-save=${(e: any) => { this.vscode.postMessage({ type: 'saveEditedImage', dataUrl: e.detail.dataUrl, name: e.detail.resultName }); this.chromaKeyDialogOpen = false; this.requestUpdate(); }}
      ></chroma-key-dialog>
    `;
  }

  private onToggleRectSelect() {
    this.rectangleSelectEnabled = !this.rectangleSelectEnabled;
    if (this.rectangleSelectEnabled) {
      this.createMode = false;
      this.transformMode = false;
      this.guidelineToolMode = false;
    }
    this.requestUpdate();
  }

  private onToggleTransformMode() {
    this.transformMode = !this.transformMode;
    if (this.transformMode) {
      this.rectangleSelectEnabled = false;
      this.createMode = false;
      this.handMode = false;
      this.guidelineToolMode = false;
    }
    this.requestUpdate();
  }

  private onToggleGuidelineTool() {
    this.guidelineToolMode = !this.guidelineToolMode;
    if (this.guidelineToolMode) {
      this.rectangleSelectEnabled = false;
      this.createMode = false;
      this.handMode = false;
      this.transformMode = false;
    }
    this.requestUpdate();
  }

  private toggleLeftPanel() {
    this.leftPanelCollapsed = !this.leftPanelCollapsed;
    this.requestUpdate();
  }

  private toggleRightPanel() {
    this.rightPanelCollapsed = !this.rightPanelCollapsed;
    this.requestUpdate();
  }

  private onResizeStart(side: 'left' | 'right', ev: MouseEvent) {
    if ((side === 'left' && this.leftPanelCollapsed) || (side === 'right' && this.rightPanelCollapsed)) {
      return;
    }
    ev.preventDefault();
    this.resizingSide = side;
    this.resizeStartX = ev.clientX;
    this.resizeStartWidth = side === 'left' ? this.leftPanelWidth : this.rightPanelWidth;
  }

  private onGlobalMouseMove(ev: MouseEvent) {
    if (!this.resizingSide) {
      return;
    }
    const delta = ev.clientX - this.resizeStartX;
    if (this.resizingSide === 'left') {
      this.leftPanelWidth = Math.max(160, Math.min(520, this.resizeStartWidth + delta));
    } else {
      this.rightPanelWidth = Math.max(260, Math.min(560, this.resizeStartWidth - delta));
    }
    this.requestUpdate();
  }

  private onGlobalMouseUp() {
    if (!this.resizingSide) {
      return;
    }
    this.resizingSide = null;
    this.requestUpdate();
  }

  private onToggleCreateMode() {
    this.createMode = !this.createMode;
    if (this.createMode) {
      this.rectangleSelectEnabled = false;
      this.handMode = false;
      this.transformMode = false;
      this.guidelineToolMode = false;
    }
    this.requestUpdate();
  }

  private onCreateFrame(e: CustomEvent) {
    const { x, y, w, h } = e.detail;
    if (!this.spriteData) {
      return;
    }
    if (!this.spriteData.frames) {
      this.spriteData.frames = {};
    }
    const name = this._generateFrameName();
    this.pushHistory();
    this.spriteData.frames[name] = { frame: { x, y, w, h } };
    this.selectedName = name;
    this.selectedNames = [name];
    this.selectedFrame = this.makeSelectedFrame(name);
    this.vscode.postMessage({ type: 'updateDocument', data: this.spriteData });
    this.requestUpdate();
  }

  private _generateFrameName(): string {
    const pattern = this.createPattern || 'frame_<auto_inc>';
    let name = pattern.replace('<auto_inc>', String(this.createAutoInc));
    while (this.spriteData?.frames?.[name]) {
      this.createAutoInc++;
      name = pattern.replace('<auto_inc>', String(this.createAutoInc));
    }
    this.createAutoInc++;
    return name;
  }

  private onMessage(ev: MessageEvent) {
    const msg = ev.data;
    if (msg.type === 'update') {
      this.spriteData = msg.data;
      this.imageUri = msg.imageUri;
      this.metaImageW = this.spriteData?.meta?.size?.w || 0;
      this.metaImageH = this.spriteData?.meta?.size?.h || 0;
      if (typeof msg.imageWidth === 'number' && msg.imageWidth > 0) {
        this.pngImageW = msg.imageWidth;
        this.pngImageH = msg.imageHeight;
        if (this.spriteData?.meta && (!this.spriteData.meta.size || this.spriteData.meta.size.w !== msg.imageWidth || this.spriteData.meta.size.h !== msg.imageHeight)) {
          this.spriteData.meta.size = { w: msg.imageWidth, h: msg.imageHeight };
          this.metaImageW = msg.imageWidth;
          this.metaImageH = msg.imageHeight;
          this.vscode.postMessage({ type: 'updateDocument', data: this.spriteData });
        }
      }
      if (this.history.length === 0) {
        const snap = JSON.stringify(this.spriteData);
        this.history = [snap];
        this.historyIndex = 0;
      }
      this.requestUpdate();
      return;
    }
    if (msg.type === 'folderPicked') {
      this.unpackFolder = msg.folderUri;
      this.requestUpdate();
      return;
    }
    if (msg.type === 'settingsLoaded') {
      if (msg.path) {
        this.settingsPath = msg.path;
      }
      this.applySettings(msg.data || {});
      this.requestUpdate();
      return;
    }
    if (msg.type === 'settingsSaved') {
      if (msg.path) {
        this.settingsPath = msg.path;
      }
      this.requestUpdate();
      return;
    }
  }

  private onSave() {
    if (!this.spriteData) {
      return;
    }
    this.vscode.postMessage({ type: 'updateDocument', data: this.spriteData });
  }

  private onAddFrame() {
    this.vscode.postMessage({ type: 'addFrame' });
  }

  private onExport(e: CustomEvent) {
    this.vscode.postMessage({ type: 'export', format: e.detail });
  }

  private onOutlineSelect(e: CustomEvent) {
    const details = e.detail;
    let name: string;
    let ctrl = false;
    let shift = false;
    if (typeof details === 'string') {
      name = details;
    } else {
      name = details.name;
      ctrl = !!details.ctrl;
      shift = !!details.shift;
    }
    if (this.spriteData?.frames?.[name]?.locked) {
      return;
    }
    this.applySelectionFromEvent(name, { ctrl, shift });
  }

  private handleHover(name: string | null) {
    const outline = this.shadowRoot?.querySelector('outline-panel') as any;
    if (outline) {
      outline.hoveredName = name;
    }
  }

  private async onDeleteFrame() {
    if (!this.selectedName) {
      return;
    }
    this.vscode.postMessage({ type: 'deleteFrameRequest', name: this.selectedName });
  }

  private async onDuplicateFrame(e?: CustomEvent<{ mode?: 'inplace' | 'direction'; direction?: 'left' | 'right' | 'up' | 'down'; margin?: number }>) {
    if (!this.selectedName || !this.spriteData || !this.spriteData.frames) {
      return;
    }
    let base = `${this.selectedName}_copy`;
    let i = 1;
    while (this.spriteData.frames[base]) {
      base = `${this.selectedName}_copy${i++}`;
    }
    const sourceFrame = this.spriteData.frames[this.selectedName].frame;
    const detail = e?.detail;
    const mode = detail?.mode || 'inplace';
    const direction = detail?.direction;
    const margin = Math.max(0, Number(detail?.margin || 0));
    const newFrame = { ...sourceFrame };
    if (mode === 'direction' && direction) {
      if (direction === 'left') {
        newFrame.x = sourceFrame.x - sourceFrame.w - margin;
      } else if (direction === 'right') {
        newFrame.x = sourceFrame.x + sourceFrame.w + margin;
      } else if (direction === 'up') {
        newFrame.y = sourceFrame.y - sourceFrame.h - margin;
      } else if (direction === 'down') {
        newFrame.y = sourceFrame.y + sourceFrame.h + margin;
      }
    }
    this.pushHistory();
    this.spriteData.frames[base] = { frame: newFrame };
    this.selectedName = base;
    this.selectedFrame = this.makeSelectedFrame(base);
    this.vscode.postMessage({ type: 'updateDocument', data: this.spriteData });
    this.requestUpdate();
  }

  private onUndo() {
    if (this.historyIndex > 0) {
      this.historyIndex--;
      this.spriteData = JSON.parse(this.history[this.historyIndex]);
      this.selectedName = null;
      this.selectedFrame = null;
      this.vscode.postMessage({ type: 'updateDocument', data: this.spriteData });
      this.requestUpdate();
    }
  }

  private onRedo() {
    if (this.historyIndex < this.history.length - 1) {
      this.historyIndex++;
      this.spriteData = JSON.parse(this.history[this.historyIndex]);
      this.selectedName = null;
      this.selectedFrame = null;
      this.vscode.postMessage({ type: 'updateDocument', data: this.spriteData });
      this.requestUpdate();
    }
  }

  private onCanvasSelect(e: CustomEvent) {
    if (this.transformMode) {
      return;
    }
    const details = e.detail;
    if (details && Array.isArray(details.names)) {
      this.selectedNames = details.names;
      this.selectedName = this.selectedNames.length ? this.selectedNames[this.selectedNames.length - 1] : null;
      this.selectedFrame = this.makeSelectedFrame(this.selectedName || undefined);
      this.requestUpdate();
      return;
    }
    this.applySelectionFromEvent(details.name, { ctrl: !!details.ctrl, shift: !!details.shift });
  }

  private onSelectAll() {
    if (this.transformMode || !this.spriteData?.frames) {
      return;
    }
    this.selectedNames = Object.keys(this.spriteData.frames).filter(n => !this.spriteData.frames[n].locked && !this.spriteData.frames[n].hidden);
    this.selectedName = this.selectedNames.length ? this.selectedNames[this.selectedNames.length - 1] : null;
    this.selectedFrame = this.makeSelectedFrame(this.selectedName || undefined);
    this.requestUpdate();
  }

  private onDeselectAll() {
    if (this.transformMode) {
      return;
    }
    this.selectedNames = [];
    this.selectedName = null;
    this.selectedFrame = null;
    this.requestUpdate();
  }

  private applySelectionFromEvent(name: string, opts: { ctrl?: boolean, shift?: boolean }) {
    if (this.transformMode) {
      return;
    }
    const allNames = Object.keys(this.spriteData?.frames || {});
    const names = allNames.filter(n => !(this.spriteData?.frames?.[n]?.locked));
    if (opts.shift && this.selectedNames.length) {
      const last = this.selectedNames[this.selectedNames.length - 1];
      const start = names.indexOf(last);
      const end = names.indexOf(name);
      if (start >= 0 && end >= 0) {
        const [s, e] = start < end ? [start, end] : [end, start];
        this.selectedNames = names.slice(s, e + 1);
      } else {
        this.selectedNames = [name];
      }
    } else if (opts.ctrl) {
      const idx = this.selectedNames.indexOf(name);
      if (idx >= 0) {
        this.selectedNames.splice(idx, 1);
      } else if (!this.spriteData.frames[name]?.locked) {
        this.selectedNames.push(name);
      }
    } else {
      this.selectedNames = [name];
    }
    this.selectedName = this.selectedNames.length ? this.selectedNames[this.selectedNames.length - 1] : null;
    this.selectedFrame = this.makeSelectedFrame(this.selectedName || undefined);
    this.requestUpdate();
  }

  private onDeleteFromOutline(e: CustomEvent) {
    const name = e.detail;
    if (!name) {
      return;
    }
    this.selectedName = name;
    this.selectedFrame = this.makeSelectedFrame(name);
    this.vscode.postMessage({ type: 'deleteFrameRequest', name });
  }

  private onToggleLock(e: CustomEvent) {
    const name = e.detail;
    if (!name || !this.spriteData?.frames) {
      return;
    }
    this.spriteData.frames[name].locked = !this.spriteData.frames[name].locked;
    if (this.spriteData.frames[name].locked) {
      const idx = this.selectedNames.indexOf(name);
      if (idx >= 0) {
        this.selectedNames.splice(idx, 1);
      }
      if (this.selectedName === name) {
        this.selectedName = this.selectedNames[this.selectedNames.length - 1] || null;
        this.selectedFrame = this.makeSelectedFrame(this.selectedName);
      }
    }
    this.requestUpdate();
  }

  private onToggleVisibility(e: CustomEvent) {
    const name = e.detail;
    if (!name || !this.spriteData?.frames) {
      return;
    }
    this.spriteData.frames[name].hidden = !this.spriteData.frames[name].hidden;
    if (this.spriteData.frames[name].hidden) {
      const idx = this.selectedNames.indexOf(name);
      if (idx >= 0) {
        this.selectedNames.splice(idx, 1);
      }
      if (this.selectedName === name) {
        this.selectedName = this.selectedNames[this.selectedNames.length - 1] || null;
        this.selectedFrame = this.makeSelectedFrame(this.selectedName);
      }
    }
    this.requestUpdate();
  }

  private makeSelectedFrame(name?: string | null) {
    if (!name || !this.spriteData?.frames) {
      return null;
    }
    const fr = this.spriteData.frames[name];
    if (!fr) {
      return null;
    }
    return { name, frame: fr.frame };
  }

  private onApplyFrame(e: CustomEvent) {
    const payload = e.detail;
    const oldName = payload.oldName || this.selectedFrame?.name || null;
    const newName = payload.name;
    if (!this.spriteData?.frames) {
      return;
    }
    this.pushHistory();
    if (oldName && oldName !== newName) {
      const entry = this.spriteData.frames[oldName];
      delete this.spriteData.frames[oldName];
      this.spriteData.frames[newName] = entry;
    }
    if (this.spriteData.frames[newName]) {
      this.spriteData.frames[newName].frame = payload.frame;
    }
    this.selectedName = newName;
    this.selectedFrame = this.makeSelectedFrame(this.selectedName);
    this.vscode.postMessage({ type: 'applyEditRequest', payload });
    this.requestUpdate();
  }

  private onOutlineRename(e: CustomEvent<{ oldName: string; newName: string }>) {
    const detail = e.detail;
    if (!detail?.oldName || !detail?.newName || !this.spriteData?.frames?.[detail.oldName]) {
      return;
    }
    const oldName = detail.oldName;
    let newName = detail.newName.trim();
    if (!newName) {
      return;
    }
    if (newName !== oldName && this.spriteData.frames[newName]) {
      newName = this.uniqueFrameName(newName);
    }
    this.pushHistory();
    const entry = this.spriteData.frames[oldName];
    delete this.spriteData.frames[oldName];
    this.spriteData.frames[newName] = entry;
    this.selectedNames = this.selectedNames.map(n => n === oldName ? newName : n);
    this.selectedName = newName;
    this.selectedFrame = this.makeSelectedFrame(newName);
    this.vscode.postMessage({ type: 'updateDocument', data: this.spriteData });
    this.requestUpdate();
  }

  private onBatchRenameApply(detail: { template: string; startIndex: number }) {
    if (!this.spriteData?.frames || this.selectedNames.length < 2) {
      return;
    }
    const template = (detail?.template || '<name>_<index>').trim() || '<name>_<index>';
    const startIndex = Number(detail?.startIndex || 0);
    const selected = this.selectedNames.filter(n => !!this.spriteData.frames[n]);
    if (!selected.length) {
      return;
    }

    const selectedSet = new Set(selected);
    const taken = new Set(Object.keys(this.spriteData.frames).filter(n => !selectedSet.has(n)));
    const renamedOrder: string[] = [];
    const mapping: Array<{ oldName: string; newName: string; entry: any }> = [];

    for (let i = 0; i < selected.length; i++) {
      const oldName = selected[i];
      const entry = this.spriteData.frames[oldName];
      let candidate = template
        .replace(/<name>/g, oldName)
        .replace(/<index>/g, String(startIndex + i))
        .trim();
      if (!candidate) {
        candidate = oldName;
      }
      while (taken.has(candidate)) {
        candidate = this.uniqueFrameName(candidate, taken);
      }
      taken.add(candidate);
      renamedOrder.push(candidate);
      mapping.push({ oldName, newName: candidate, entry });
    }

    this.pushHistory();
    const rebuilt: any = {};
    for (const [name, value] of Object.entries(this.spriteData.frames)) {
      if (!selectedSet.has(name)) {
        rebuilt[name] = value;
      }
    }
    for (const item of mapping) {
      rebuilt[item.newName] = item.entry;
    }
    this.spriteData.frames = rebuilt;
    this.selectedNames = renamedOrder;
    this.selectedName = renamedOrder.length ? renamedOrder[renamedOrder.length - 1] : null;
    this.selectedFrame = this.makeSelectedFrame(this.selectedName || undefined);
    this.batchRenameDialogOpen = false;
    this.vscode.postMessage({ type: 'updateDocument', data: this.spriteData });
    this.requestUpdate();
  }

  private pushHistory() {
    try {
      const snap = JSON.stringify(this.spriteData || {});
      if (this.historyIndex < this.history.length - 1) {
        this.history = this.history.slice(0, this.historyIndex + 1);
      }
      this.history.push(snap);
      this.historyIndex = this.history.length - 1;
      if (this.history.length > this.undoMaxSteps) {
        this.history.shift();
      }
    } catch {}
  }

  private onOpenExportDialog() {
    this.exportDialogOpen = true;
    this.requestUpdate();
  }

  private onOpenSplitDialog() {
    this.splitDialogOpen = true;
    this.requestUpdate();
  }

  private onOpenConvertDialog() {
    this.convertDialogOpen = true;
    this.requestUpdate();
  }

  private onOpenResizeDialog() {
    this.resizeDialogOpen = true;
    this.requestUpdate();
  }

  private onOpenEditDialog() {
    this.editDialogOpen = true;
    this.requestUpdate();
  }

  private onOpenSettingsDialog() {
    this.settingsDialogOpen = true;
    this.requestUpdate();
  }

  private onSplitApply(detail: { pattern: string; mode: 'cell' | 'grid'; cellW: number; cellH: number; rows: number; cols: number; count: number; startIndex: number }) {
    if (!this.spriteData) {
      return;
    }
    if (!this.spriteData.frames) {
      this.spriteData.frames = {};
    }
    const imgW = this.pngImageW || this.metaImageW;
    const imgH = this.pngImageH || this.metaImageH;
    if (!imgW || !imgH) {
      alert('Image dimensions are not available for split.');
      return;
    }
    const { pattern, mode, count, startIndex } = detail;
    let cols: number, rows: number, cellW: number, cellH: number;
    if (mode === 'cell') {
      cellW = Math.max(1, detail.cellW);
      cellH = Math.max(1, detail.cellH);
      cols = Math.max(1, Math.floor(imgW / cellW));
      rows = Math.max(1, Math.floor(imgH / cellH));
    } else {
      cols = Math.max(1, detail.cols);
      rows = Math.max(1, detail.rows);
      cellW = Math.max(1, Math.floor(imgW / cols));
      cellH = Math.max(1, Math.floor(imgH / rows));
    }
    const limit = count > 0 ? count : rows * cols;
    let created = 0;
    this.pushHistory();
    outer: for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (created >= limit) {
          break outer;
        }
        const x = c * cellW, y = r * cellH;
        const w = Math.min(cellW, imgW - x), h = Math.min(cellH, imgH - y);
        if (w <= 0 || h <= 0) {
          continue;
        }
        const name = this.uniqueFrameName(this._renderSplitName(pattern, startIndex + created, r, c));
        this.spriteData.frames[name] = { frame: { x, y, w, h } };
        created++;
      }
    }
    if (created > 0) {
      this.vscode.postMessage({ type: 'updateDocument', data: this.spriteData });
    }
    this.splitDialogOpen = false;
    this.requestUpdate();
  }

  private _renderSplitName(pattern: string, index: number, row: number, col: number) {
    return (pattern || 'frame_<index>')
      .replace(/<index>/g, String(index))
      .replace(/<auto_inc>/g, String(index))
      .replace(/<row>/g, String(row))
      .replace(/<col>/g, String(col));
  }

  private onResizeApply(detail: { mode: string; customSpec: string }) {
    if (detail.mode === 'custom') {
      const spec = detail.customSpec.trim();
      if (spec) {
        this.vscode.postMessage({ type: 'smartResizeCustom', spec });
      }
    } else {
      const factor = detail.mode === '25' ? 0.25 : detail.mode === '50' ? 0.5 : 0.75;
      this.vscode.postMessage({ type: 'smartResize', factor });
    }
    this.resizeDialogOpen = false;
    this.requestUpdate();
  }

  private uniqueFrameName(name: string, takenSet?: Set<string>) {
    if (!takenSet && !this.spriteData?.frames?.[name]) {
      return name;
    }
    if (takenSet && !takenSet.has(name)) {
      return name;
    }
    let i = 1;
    while ((takenSet && takenSet.has(`${name}_${i}`)) || (!takenSet && this.spriteData.frames[`${name}_${i}`])) {
      i++;
    }
    return `${name}_${i}`;
  }

  private onSettingsLoadDefaults() {
    try {
      const raw = localStorage.getItem('SpriteEditor.Settings.defaults');
      if (raw) {
        this.applySettings(JSON.parse(raw));
      }
    } catch {}
    this.requestUpdate();
  }

  private onSettingsSaveDefaults() {
    localStorage.setItem('SpriteEditor.Settings.defaults', JSON.stringify(this.currentSettings()));
    this.requestUpdate();
  }

  private currentSettings() {
    return {
      showGuideline: this.showGuideline,
      showGrid: this.showGrid,
      gridSize: this.gridSize,
      backgroundColor: this.backgroundColor,
      undoMaxSteps: this.undoMaxSteps,
      exportFormat: this.exportFormat,
    };
  }

  private applySettings(data: any) {
    if (typeof data?.showGuideline === 'boolean') {
      this.showGuideline = data.showGuideline;
    }
    if (typeof data?.showGrid === 'boolean') {
      this.showGrid = data.showGrid;
    }
    if (typeof data?.gridSize === 'number') {
      this.gridSize = Math.max(4, Math.min(256, Math.round(data.gridSize)));
    }
    if (typeof data?.backgroundColor === 'string' && data.backgroundColor.trim()) {
      this.backgroundColor = data.backgroundColor;
    }
    if (typeof data?.undoMaxSteps === 'number') {
      this.undoMaxSteps = Math.max(5, Math.min(500, Math.round(data.undoMaxSteps)));
    }
    if (typeof data?.exportFormat === 'string' && data.exportFormat.trim()) {
      this.exportFormat = data.exportFormat;
    }
  }

  private onClearAllGuidelines() {
    this.clearGuidelinesNonce++;
    this.requestUpdate();
  }

  private onAlign(e: CustomEvent) {
    const alignType = e.detail as string;
    if (!this.spriteData?.frames || this.selectedNames.length < 2) {
      return;
    }
    this.pushHistory();
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const name of this.selectedNames) {
      const fr = this.spriteData.frames[name]?.frame;
      if (fr) {
        minX = Math.min(minX, fr.x);
        maxX = Math.max(maxX, fr.x + fr.w);
        minY = Math.min(minY, fr.y);
        maxY = Math.max(maxY, fr.y + fr.h);
      }
    }
    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;
    for (const name of this.selectedNames) {
      const fr = this.spriteData.frames[name]?.frame;
      if (fr) {
        switch (alignType) {
          case 'left':
            fr.x = minX;
            break;
          case 'center':
            fr.x = centerX - fr.w / 2;
            break;
          case 'right':
            fr.x = maxX - fr.w;
            break;
          case 'top':
            fr.y = minY;
            break;
          case 'middle':
            fr.y = centerY - fr.h / 2;
            break;
          case 'bottom':
            fr.y = maxY - fr.h;
            break;
        }
      }
    }
    this.vscode.postMessage({ type: 'updateDocument', data: this.spriteData });
    this.requestUpdate();
  }

  private onOpenUnpackDialog() {
    this.unpackDialogOpen = true;
    this.requestUpdate();
  }

  private async onUnpackConfirm(detail: { folderUri: string; pattern: string }) {
    if (!this.spriteData?.frames || !this.imageUri) {
      this.unpackDialogOpen = false;
      this.requestUpdate();
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = this.imageUri;
    await new Promise(res => { img.onload = res; img.onerror = res; });
    const files: Array<{ name: string; dataUrl: string }> = [];
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;
    for (const [name, val] of Object.entries(this.spriteData.frames)) {
      const fr = (val as any).frame;
      canvas.width = Math.max(1, fr.w);
      canvas.height = Math.max(1, fr.h);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, fr.x, fr.y, fr.w, fr.h, 0, 0, fr.w, fr.h);
      files.push({ name, dataUrl: canvas.toDataURL('image/png') });
    }
    this.vscode.postMessage({ type: 'unpackFrames', files, folderUri: detail.folderUri, pattern: detail.pattern });
    this.unpackDialogOpen = false;
    this.requestUpdate();
  }

  private onOpenScaleDialog() {
    this.metaImageW = this.spriteData?.meta?.size?.w || 0;
    this.metaImageH = this.spriteData?.meta?.size?.h || 0;
    if (this.imageUri) {
      const img = new Image();
      img.onload = () => {
        this.pngImageW = img.naturalWidth || this.pngImageW;
        this.pngImageH = img.naturalHeight || this.pngImageH;
        this.requestUpdate();
      };
      img.src = this.imageUri;
    }
    this.scaleDialogOpen = true;
    this.requestUpdate();
  }

  private onScaleApply(detail: { newWidth: number; newHeight: number }) {
    const { newWidth, newHeight } = detail;
    if (!this.spriteData?.frames) {
      alert('No sprite data available to scale.');
      return;
    }
    const srcW = this.metaImageW || this.pngImageW || 0;
    const srcH = this.metaImageH || this.pngImageH || 0;
    if (!srcW || !srcH) {
      alert('Source (atlas meta) dimensions are not available.');
      return;
    }
    this.pushHistory();
    const scaleX = newWidth / srcW;
    const scaleY = newHeight / srcH;
    for (const name in this.spriteData.frames) {
      const fr = this.spriteData.frames[name].frame;
      fr.x = Math.round(fr.x * scaleX);
      fr.y = Math.round(fr.y * scaleY);
      fr.w = Math.round(fr.w * scaleX);
      fr.h = Math.round(fr.h * scaleY);
    }
    this.vscode.postMessage({ type: 'updateDocument', data: this.spriteData });
    this.vscode.postMessage({ type: 'scaleFrames', newWidth, newHeight, scaleX, scaleY });
    this.scaleDialogOpen = false;
    this.requestUpdate();
  }
}

customElements.define('sprite-editor-app', SpriteEditorApp);
