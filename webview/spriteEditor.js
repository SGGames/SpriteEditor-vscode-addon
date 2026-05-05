/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ([
/* 0 */,
/* 1 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SpriteEditorApp: () => (/* binding */ SpriteEditorApp)
/* harmony export */ });
/* harmony import */ var lit__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2);
/* harmony import */ var _editor_toolbar__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(8);
/* harmony import */ var _outline_panel__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(9);
/* harmony import */ var _properties_panel__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(10);
/* harmony import */ var _sprite_canvas__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(11);
/* harmony import */ var _image_editor__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(13);
/* harmony import */ var _dialogs_export_dialog__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(14);
/* harmony import */ var _dialogs_scale_dialog__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(16);
/* harmony import */ var _dialogs_help_dialog__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(17);
/* harmony import */ var _dialogs_unpack_dialog__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(18);
/* harmony import */ var _dialogs_split_dialog__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(19);
/* harmony import */ var _dialogs_settings_dialog__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(20);
/* harmony import */ var _dialogs_convert_dialog__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(21);
/* harmony import */ var _dialogs_resize_dialog__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(22);
/* harmony import */ var _dialogs_edit_dialog__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(23);
/* harmony import */ var _dialogs_chroma_key_dialog__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(24);
/* harmony import */ var _dialogs_batch_rename_dialog__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(25);

















class SpriteEditorApp extends lit__WEBPACK_IMPORTED_MODULE_0__.LitElement {
    constructor() {
        super();
        this.vscode = acquireVsCodeApi();
        this.spriteData = null;
        this.selectedName = null;
        this.selectedFrame = null;
        this.selectedNames = [];
        this.scaleDialogOpen = false;
        this.metaImageW = 0;
        this.metaImageH = 0;
        this.pngImageW = 0;
        this.pngImageH = 0;
        this.unpackDialogOpen = false;
        this.history = [];
        this.historyIndex = -1;
        this.rectangleSelectEnabled = false;
        this.handMode = false;
        this.transformMode = false;
        this.guidelineToolMode = false;
        this.guidelineAddMode = 'both';
        this.exportDialogOpen = false;
        this.exportFormat = 'json';
        this.helpDialogOpen = false;
        this.createMode = false;
        this.createPattern = 'frame_<auto_inc>';
        this.createAutoInc = 0;
        this.chromaKeyDialogOpen = false;
        this.settingsDialogOpen = false;
        this.settingsPath = '';
        this.showGuideline = true;
        this.showGrid = true;
        this.gridSize = 20;
        this.backgroundColor = '#1e1e1e';
        this.undoMaxSteps = 50;
        this.clearGuidelinesNonce = 0;
        this.splitDialogOpen = false;
        this.convertDialogOpen = false;
        this.resizeDialogOpen = false;
        this.editDialogOpen = false;
        this.batchRenameDialogOpen = false;
        this.outlineSearchText = '';
        this.leftPanelWidth = 240;
        this.rightPanelWidth = 340;
        this.leftPanelCollapsed = false;
        this.rightPanelCollapsed = false;
        this.resizingSide = null;
        this.resizeStartX = 0;
        this.resizeStartWidth = 0;
        window.addEventListener('message', this.onMessage.bind(this));
        window.addEventListener('keydown', (ev) => {
            if ((ev.ctrlKey || ev.metaKey) && ev.key === 's') {
                ev.preventDefault();
                this.onSave();
            }
        });
        window.addEventListener('mousemove', (ev) => this.onGlobalMouseMove(ev));
        window.addEventListener('mouseup', () => this.onGlobalMouseUp());
        window.addEventListener('open-chroma-key', () => { this.chromaKeyDialogOpen = true; this.requestUpdate(); });
    }
    onOutlineSearch(e) {
        this.outlineSearchText = e.target.value;
        this.requestUpdate();
    }
    onModeToggle() {
        this.handMode = !this.handMode;
        if (this.handMode) {
            this.createMode = false;
            this.transformMode = false;
            this.guidelineToolMode = false;
        }
        this.requestUpdate();
    }
    render() {
        var _a, _b, _c, _d;
        return (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
      <div id="app">
        <editor-toolbar .multiCount=${this.selectedNames.length} .rectangleSelectEnabled=${this.rectangleSelectEnabled} .handMode=${this.handMode} .transformMode=${this.transformMode} .guidelineToolMode=${this.guidelineToolMode} .guidelineAddMode=${this.guidelineAddMode} .createMode=${this.createMode} @toggle-rect-select=${() => this.onToggleRectSelect()} @toggle-transform-mode=${() => this.onToggleTransformMode()} @toggle-guideline-tool=${() => this.onToggleGuidelineTool()} @set-guideline-add-mode=${(e) => { this.guidelineAddMode = e.detail; this.requestUpdate(); }} @toggle-create-mode=${() => this.onToggleCreateMode()} @save=${() => this.onSave()} @add-frame="${this.onAddFrame}" @delete-frame="${this.onDeleteFrame}" @duplicate-frame="${this.onDuplicateFrame}" @undo="${this.onUndo}" @redo="${this.onRedo}" @align=${(e) => this.onAlign(e)} @open-export-dialog=${() => this.onOpenExportDialog()} @open-unpack-dialog=${() => this.onOpenUnpackDialog()} @open-split-dialog=${() => this.onOpenSplitDialog()} @open-convert-dialog=${() => this.onOpenConvertDialog()} @open-resize-dialog=${() => this.onOpenResizeDialog()} @open-edit-dialog=${() => this.onOpenEditDialog()} @open-batch-rename=${() => { this.batchRenameDialogOpen = true; this.requestUpdate(); }} @open-settings=${() => this.onOpenSettingsDialog()} @open-help=${() => { this.helpDialogOpen = true; this.requestUpdate(); }} @scale-to-png=${() => this.onOpenScaleDialog()} @select-all=${() => this.onSelectAll()} @deselect-all=${() => this.onDeselectAll()} @mode-toggle=${() => this.onModeToggle()}></editor-toolbar>
        <div id="editor-container">
          <div class="sidebar left ${this.leftPanelCollapsed ? 'collapsed' : ''}" style="flex: 0 0 ${this.leftPanelCollapsed ? 34 : this.leftPanelWidth}px;">
            <div class="sidebar-header">
              ${this.leftPanelCollapsed ? lit__WEBPACK_IMPORTED_MODULE_0__.nothing : (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `<span class="sidebar-title">File Structure</span>`}
              <button class="sidebar-toggle" title="${this.leftPanelCollapsed ? 'Show frames panel' : 'Hide frames panel'}" @click=${() => this.toggleLeftPanel()}>
                ${this.leftPanelCollapsed ? '»' : '«'}
              </button>
            </div>
            ${this.leftPanelCollapsed ? lit__WEBPACK_IMPORTED_MODULE_0__.nothing : (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
              <div style="padding: 4px 8px; border-bottom: 1px solid var(--vscode-editorWidget-border);">
                <input type="search" placeholder="Search frames..." .value=${this.outlineSearchText} @input=${this.onOutlineSearch} style="width: 100%; box-sizing: border-box;">
              </div>
              <div class="sidebar-content">
                <outline-panel .frames=${((_a = this.spriteData) === null || _a === void 0 ? void 0 : _a.frames) || {}} .selectedName=${this.selectedName} .selectedNames=${this.selectedNames} .searchText=${this.outlineSearchText} @select-frame=${this.onOutlineSelect} @rename-frame=${this.onOutlineRename} @delete-frame=${(e) => this.onDeleteFromOutline(e)} @toggle-lock=${(e) => this.onToggleLock(e)} @toggle-visibility=${(e) => this.onToggleVisibility(e)}></outline-panel>
              </div>
            `}
          </div>
          <div class="splitter ${this.leftPanelCollapsed ? 'disabled' : ''} ${this.resizingSide === 'left' ? 'active' : ''}" @mousedown=${(e) => this.onResizeStart('left', e)}></div>
          
          <div class="canvas-container">
            <sprite-canvas .data=${this.spriteData} .imageUri=${this.imageUri} .selectedName=${this.selectedName} .selectedNames=${this.selectedNames} .rectangleSelectEnabled=${this.rectangleSelectEnabled} .createMode=${this.createMode} .transformMode=${this.transformMode} .guidelineToolMode=${this.guidelineToolMode} .guidelineAddMode=${this.guidelineAddMode} .showGrid=${this.showGrid} .gridSize=${this.gridSize} .backgroundColor=${this.backgroundColor} .showGuideline=${this.showGuideline} .clearGuidelinesNonce=${this.clearGuidelinesNonce} @select-frame=${this.onCanvasSelect} @hover-frame=${(e) => { this.handleHover(e.detail); }} @apply-frame=${this.onApplyFrame} @create-frame=${(e) => this.onCreateFrame(e)}></sprite-canvas>
          </div>
          <div class="splitter ${this.rightPanelCollapsed ? 'disabled' : ''} ${this.resizingSide === 'right' ? 'active' : ''}" @mousedown=${(e) => this.onResizeStart('right', e)}></div>
          <div class="sidebar right ${this.rightPanelCollapsed ? 'collapsed' : ''}" style="flex: 0 0 ${this.rightPanelCollapsed ? 34 : this.rightPanelWidth}px;">
            <div class="sidebar-header">
              <button class="sidebar-toggle" title="${this.rightPanelCollapsed ? 'Show inspector panel' : 'Hide inspector panel'}" @click=${() => this.toggleRightPanel()}>
                ${this.rightPanelCollapsed ? '«' : '»'}
              </button>
              ${this.rightPanelCollapsed ? lit__WEBPACK_IMPORTED_MODULE_0__.nothing : (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `<span class="sidebar-title">Inspector</span>`}
            </div>
            ${this.rightPanelCollapsed ? lit__WEBPACK_IMPORTED_MODULE_0__.nothing : (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
              <div class="sidebar-content right-stack">
                <properties-panel .frame=${this.selectedFrame} .frames=${((_b = this.spriteData) === null || _b === void 0 ? void 0 : _b.frames) || {}} .selectedNames=${this.selectedNames} .imageUri=${this.imageUri} .imageWidth=${this.pngImageW} .imageHeight=${this.pngImageH} .createMode=${this.createMode} .createPattern=${this.createPattern} @apply-frame=${this.onApplyFrame} @update-create-pattern=${(e) => { this.createPattern = e.detail; this.requestUpdate(); }}></properties-panel>
              </div>
            `}
          </div>
        </div>
        <export-dialog .open=${this.exportDialogOpen} .format=${this.exportFormat}
          @dialog-close=${() => { this.exportDialogOpen = false; this.requestUpdate(); }}
          @export-save=${(e) => { this.exportFormat = e.detail; this.vscode.postMessage({ type: 'export', format: e.detail }); this.exportDialogOpen = false; this.requestUpdate(); }}
        ></export-dialog>
        <scale-dialog .open=${this.scaleDialogOpen} .metaW=${this.metaImageW} .metaH=${this.metaImageH} .pngW=${this.pngImageW} .pngH=${this.pngImageH}
          @dialog-close=${() => { this.scaleDialogOpen = false; this.requestUpdate(); }}
          @scale-apply=${(e) => this.onScaleApply(e.detail)}
        ></scale-dialog>
        <help-dialog .open=${this.helpDialogOpen}
          @dialog-close=${() => { this.helpDialogOpen = false; this.requestUpdate(); }}
        ></help-dialog>
        <unpack-dialog .open=${this.unpackDialogOpen} .folderUri=${this.unpackFolder || ''}
          @dialog-close=${() => { this.unpackDialogOpen = false; this.requestUpdate(); }}
          @pick-folder=${() => this.vscode.postMessage({ type: 'pickFolder' })}
          @unpack-confirm=${(e) => this.onUnpackConfirm(e.detail)}
        ></unpack-dialog>
        <split-dialog .open=${this.splitDialogOpen}
          @dialog-close=${() => { this.splitDialogOpen = false; this.requestUpdate(); }}
          @split-apply=${(e) => this.onSplitApply(e.detail)}
        ></split-dialog>
        <settings-dialog .open=${this.settingsDialogOpen}
          .exportFormat=${this.exportFormat}
          .showGuideline=${this.showGuideline} .showGrid=${this.showGrid}
          .gridSize=${this.gridSize} .backgroundColor=${this.backgroundColor} .undoMaxSteps=${this.undoMaxSteps}
          @dialog-close=${() => { this.settingsDialogOpen = false; this.requestUpdate(); }}
          @settings-change=${(e) => { const { key, value } = e.detail; this[key] = value; this.requestUpdate(); }}
          @load-defaults=${() => this.onSettingsLoadDefaults()}
          @save-defaults=${() => this.onSettingsSaveDefaults()}
          @load-file=${(e) => {
            if (e.detail) {
                this.settingsPath = e.detail;
            }
            this.vscode.postMessage({ type: 'loadSettings', path: this.settingsPath });
        }}
          @save-file=${(e) => {
            if (e.detail) {
                this.settingsPath = e.detail;
            }
            this.vscode.postMessage({ type: 'saveSettings', path: this.settingsPath, data: this.currentSettings() });
        }}
          @clear-guidelines=${() => this.onClearAllGuidelines()}
        ></settings-dialog>
        <convert-dialog .open=${this.convertDialogOpen}
          @dialog-close=${() => { this.convertDialogOpen = false; this.requestUpdate(); }}
          @convert-apply=${(e) => { var _a, _b; this.vscode.postMessage({ type: 'convertImage', format: e.detail, uri: this.imageUri, name: ((_b = (_a = this.spriteData) === null || _a === void 0 ? void 0 : _a.meta) === null || _b === void 0 ? void 0 : _b.image) || '' }); this.convertDialogOpen = false; this.requestUpdate(); }}
        ></convert-dialog>
        <resize-dialog .open=${this.resizeDialogOpen}
          @dialog-close=${() => { this.resizeDialogOpen = false; this.requestUpdate(); }}
          @resize-apply=${(e) => this.onResizeApply(e.detail)}
        ></resize-dialog>
        <edit-dialog .open=${this.editDialogOpen}
          @dialog-close=${() => { this.editDialogOpen = false; this.requestUpdate(); }}
          @open-image-editor=${() => { var _a, _b; window.dispatchEvent(new CustomEvent('open-image-editor', { detail: { uri: this.imageUri, name: ((_b = (_a = this.spriteData) === null || _a === void 0 ? void 0 : _a.meta) === null || _b === void 0 ? void 0 : _b.image) || '' } })); this.editDialogOpen = false; this.requestUpdate(); }}
          @open-convert-dialog=${() => { this.editDialogOpen = false; this.convertDialogOpen = true; this.requestUpdate(); }}
          @open-resize-dialog=${() => { this.editDialogOpen = false; this.resizeDialogOpen = true; this.requestUpdate(); }}
          @open-chroma-key=${() => { this.editDialogOpen = false; this.chromaKeyDialogOpen = true; this.requestUpdate(); }}
        ></edit-dialog>
        <batch-rename-dialog .open=${this.batchRenameDialogOpen} .count=${this.selectedNames.length}
          @dialog-close=${() => { this.batchRenameDialogOpen = false; this.requestUpdate(); }}
          @batch-rename-apply=${(e) => this.onBatchRenameApply(e.detail)}
        ></batch-rename-dialog>
        <image-editor></image-editor>
      </div>
      <chroma-key-dialog .open=${this.chromaKeyDialogOpen}
        .imageUri=${this.imageUri || ''} .imageName=${((_d = (_c = this.spriteData) === null || _c === void 0 ? void 0 : _c.meta) === null || _d === void 0 ? void 0 : _d.image) || ''}
        @dialog-close=${() => { this.chromaKeyDialogOpen = false; this.requestUpdate(); }}
        @chroma-save=${(e) => { this.vscode.postMessage({ type: 'saveEditedImage', dataUrl: e.detail.dataUrl, name: e.detail.resultName }); this.chromaKeyDialogOpen = false; this.requestUpdate(); }}
      ></chroma-key-dialog>
    `;
    }
    onToggleRectSelect() {
        this.rectangleSelectEnabled = !this.rectangleSelectEnabled;
        if (this.rectangleSelectEnabled) {
            this.createMode = false;
            this.transformMode = false;
            this.guidelineToolMode = false;
        }
        this.requestUpdate();
    }
    onToggleTransformMode() {
        this.transformMode = !this.transformMode;
        if (this.transformMode) {
            this.rectangleSelectEnabled = false;
            this.createMode = false;
            this.handMode = false;
            this.guidelineToolMode = false;
        }
        this.requestUpdate();
    }
    onToggleGuidelineTool() {
        this.guidelineToolMode = !this.guidelineToolMode;
        if (this.guidelineToolMode) {
            this.rectangleSelectEnabled = false;
            this.createMode = false;
            this.handMode = false;
            this.transformMode = false;
        }
        this.requestUpdate();
    }
    toggleLeftPanel() {
        this.leftPanelCollapsed = !this.leftPanelCollapsed;
        this.requestUpdate();
    }
    toggleRightPanel() {
        this.rightPanelCollapsed = !this.rightPanelCollapsed;
        this.requestUpdate();
    }
    onResizeStart(side, ev) {
        if ((side === 'left' && this.leftPanelCollapsed) || (side === 'right' && this.rightPanelCollapsed)) {
            return;
        }
        ev.preventDefault();
        this.resizingSide = side;
        this.resizeStartX = ev.clientX;
        this.resizeStartWidth = side === 'left' ? this.leftPanelWidth : this.rightPanelWidth;
    }
    onGlobalMouseMove(ev) {
        if (!this.resizingSide) {
            return;
        }
        const delta = ev.clientX - this.resizeStartX;
        if (this.resizingSide === 'left') {
            this.leftPanelWidth = Math.max(160, Math.min(520, this.resizeStartWidth + delta));
        }
        else {
            this.rightPanelWidth = Math.max(260, Math.min(560, this.resizeStartWidth - delta));
        }
        this.requestUpdate();
    }
    onGlobalMouseUp() {
        if (!this.resizingSide) {
            return;
        }
        this.resizingSide = null;
        this.requestUpdate();
    }
    onToggleCreateMode() {
        this.createMode = !this.createMode;
        if (this.createMode) {
            this.rectangleSelectEnabled = false;
            this.handMode = false;
            this.transformMode = false;
            this.guidelineToolMode = false;
        }
        this.requestUpdate();
    }
    onCreateFrame(e) {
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
    _generateFrameName() {
        var _a, _b;
        const pattern = this.createPattern || 'frame_<auto_inc>';
        let name = pattern.replace('<auto_inc>', String(this.createAutoInc));
        while ((_b = (_a = this.spriteData) === null || _a === void 0 ? void 0 : _a.frames) === null || _b === void 0 ? void 0 : _b[name]) {
            this.createAutoInc++;
            name = pattern.replace('<auto_inc>', String(this.createAutoInc));
        }
        this.createAutoInc++;
        return name;
    }
    onMessage(ev) {
        var _a, _b, _c, _d, _e, _f, _g;
        const msg = ev.data;
        if (msg.type === 'update') {
            this.spriteData = msg.data;
            this.imageUri = msg.imageUri;
            this.metaImageW = ((_c = (_b = (_a = this.spriteData) === null || _a === void 0 ? void 0 : _a.meta) === null || _b === void 0 ? void 0 : _b.size) === null || _c === void 0 ? void 0 : _c.w) || 0;
            this.metaImageH = ((_f = (_e = (_d = this.spriteData) === null || _d === void 0 ? void 0 : _d.meta) === null || _e === void 0 ? void 0 : _e.size) === null || _f === void 0 ? void 0 : _f.h) || 0;
            if (typeof msg.imageWidth === 'number' && msg.imageWidth > 0) {
                this.pngImageW = msg.imageWidth;
                this.pngImageH = msg.imageHeight;
                if (((_g = this.spriteData) === null || _g === void 0 ? void 0 : _g.meta) && (!this.spriteData.meta.size || this.spriteData.meta.size.w !== msg.imageWidth || this.spriteData.meta.size.h !== msg.imageHeight)) {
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
    onSave() {
        if (!this.spriteData) {
            return;
        }
        this.vscode.postMessage({ type: 'updateDocument', data: this.spriteData });
    }
    onAddFrame() {
        this.vscode.postMessage({ type: 'addFrame' });
    }
    onExport(e) {
        this.vscode.postMessage({ type: 'export', format: e.detail });
    }
    onOutlineSelect(e) {
        var _a, _b, _c;
        const details = e.detail;
        let name;
        let ctrl = false;
        let shift = false;
        if (typeof details === 'string') {
            name = details;
        }
        else {
            name = details.name;
            ctrl = !!details.ctrl;
            shift = !!details.shift;
        }
        if ((_c = (_b = (_a = this.spriteData) === null || _a === void 0 ? void 0 : _a.frames) === null || _b === void 0 ? void 0 : _b[name]) === null || _c === void 0 ? void 0 : _c.locked) {
            return;
        }
        this.applySelectionFromEvent(name, { ctrl, shift });
    }
    handleHover(name) {
        var _a;
        const outline = (_a = this.shadowRoot) === null || _a === void 0 ? void 0 : _a.querySelector('outline-panel');
        if (outline) {
            outline.hoveredName = name;
        }
    }
    async onDeleteFrame() {
        if (!this.selectedName) {
            return;
        }
        this.vscode.postMessage({ type: 'deleteFrameRequest', name: this.selectedName });
    }
    async onDuplicateFrame(e) {
        if (!this.selectedName || !this.spriteData || !this.spriteData.frames) {
            return;
        }
        let base = `${this.selectedName}_copy`;
        let i = 1;
        while (this.spriteData.frames[base]) {
            base = `${this.selectedName}_copy${i++}`;
        }
        const sourceFrame = this.spriteData.frames[this.selectedName].frame;
        const detail = e === null || e === void 0 ? void 0 : e.detail;
        const mode = (detail === null || detail === void 0 ? void 0 : detail.mode) || 'inplace';
        const direction = detail === null || detail === void 0 ? void 0 : detail.direction;
        const margin = Math.max(0, Number((detail === null || detail === void 0 ? void 0 : detail.margin) || 0));
        const newFrame = { ...sourceFrame };
        if (mode === 'direction' && direction) {
            if (direction === 'left') {
                newFrame.x = sourceFrame.x - sourceFrame.w - margin;
            }
            else if (direction === 'right') {
                newFrame.x = sourceFrame.x + sourceFrame.w + margin;
            }
            else if (direction === 'up') {
                newFrame.y = sourceFrame.y - sourceFrame.h - margin;
            }
            else if (direction === 'down') {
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
    onUndo() {
        if (this.historyIndex > 0) {
            this.historyIndex--;
            this.spriteData = JSON.parse(this.history[this.historyIndex]);
            this.selectedName = null;
            this.selectedFrame = null;
            this.vscode.postMessage({ type: 'updateDocument', data: this.spriteData });
            this.requestUpdate();
        }
    }
    onRedo() {
        if (this.historyIndex < this.history.length - 1) {
            this.historyIndex++;
            this.spriteData = JSON.parse(this.history[this.historyIndex]);
            this.selectedName = null;
            this.selectedFrame = null;
            this.vscode.postMessage({ type: 'updateDocument', data: this.spriteData });
            this.requestUpdate();
        }
    }
    onCanvasSelect(e) {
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
    onSelectAll() {
        var _a;
        if (this.transformMode || !((_a = this.spriteData) === null || _a === void 0 ? void 0 : _a.frames)) {
            return;
        }
        this.selectedNames = Object.keys(this.spriteData.frames).filter(n => !this.spriteData.frames[n].locked && !this.spriteData.frames[n].hidden);
        this.selectedName = this.selectedNames.length ? this.selectedNames[this.selectedNames.length - 1] : null;
        this.selectedFrame = this.makeSelectedFrame(this.selectedName || undefined);
        this.requestUpdate();
    }
    onDeselectAll() {
        if (this.transformMode) {
            return;
        }
        this.selectedNames = [];
        this.selectedName = null;
        this.selectedFrame = null;
        this.requestUpdate();
    }
    applySelectionFromEvent(name, opts) {
        var _a, _b;
        if (this.transformMode) {
            return;
        }
        const allNames = Object.keys(((_a = this.spriteData) === null || _a === void 0 ? void 0 : _a.frames) || {});
        const names = allNames.filter(n => { var _a, _b, _c; return !((_c = (_b = (_a = this.spriteData) === null || _a === void 0 ? void 0 : _a.frames) === null || _b === void 0 ? void 0 : _b[n]) === null || _c === void 0 ? void 0 : _c.locked); });
        if (opts.shift && this.selectedNames.length) {
            const last = this.selectedNames[this.selectedNames.length - 1];
            const start = names.indexOf(last);
            const end = names.indexOf(name);
            if (start >= 0 && end >= 0) {
                const [s, e] = start < end ? [start, end] : [end, start];
                this.selectedNames = names.slice(s, e + 1);
            }
            else {
                this.selectedNames = [name];
            }
        }
        else if (opts.ctrl) {
            const idx = this.selectedNames.indexOf(name);
            if (idx >= 0) {
                this.selectedNames.splice(idx, 1);
            }
            else if (!((_b = this.spriteData.frames[name]) === null || _b === void 0 ? void 0 : _b.locked)) {
                this.selectedNames.push(name);
            }
        }
        else {
            this.selectedNames = [name];
        }
        this.selectedName = this.selectedNames.length ? this.selectedNames[this.selectedNames.length - 1] : null;
        this.selectedFrame = this.makeSelectedFrame(this.selectedName || undefined);
        this.requestUpdate();
    }
    onDeleteFromOutline(e) {
        const name = e.detail;
        if (!name) {
            return;
        }
        this.selectedName = name;
        this.selectedFrame = this.makeSelectedFrame(name);
        this.vscode.postMessage({ type: 'deleteFrameRequest', name });
    }
    onToggleLock(e) {
        var _a;
        const name = e.detail;
        if (!name || !((_a = this.spriteData) === null || _a === void 0 ? void 0 : _a.frames)) {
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
    onToggleVisibility(e) {
        var _a;
        const name = e.detail;
        if (!name || !((_a = this.spriteData) === null || _a === void 0 ? void 0 : _a.frames)) {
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
    makeSelectedFrame(name) {
        var _a;
        if (!name || !((_a = this.spriteData) === null || _a === void 0 ? void 0 : _a.frames)) {
            return null;
        }
        const fr = this.spriteData.frames[name];
        if (!fr) {
            return null;
        }
        return { name, frame: fr.frame };
    }
    onApplyFrame(e) {
        var _a, _b;
        const payload = e.detail;
        const oldName = payload.oldName || ((_a = this.selectedFrame) === null || _a === void 0 ? void 0 : _a.name) || null;
        const newName = payload.name;
        if (!((_b = this.spriteData) === null || _b === void 0 ? void 0 : _b.frames)) {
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
    onOutlineRename(e) {
        var _a, _b;
        const detail = e.detail;
        if (!(detail === null || detail === void 0 ? void 0 : detail.oldName) || !(detail === null || detail === void 0 ? void 0 : detail.newName) || !((_b = (_a = this.spriteData) === null || _a === void 0 ? void 0 : _a.frames) === null || _b === void 0 ? void 0 : _b[detail.oldName])) {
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
    onBatchRenameApply(detail) {
        var _a;
        if (!((_a = this.spriteData) === null || _a === void 0 ? void 0 : _a.frames) || this.selectedNames.length < 2) {
            return;
        }
        const template = ((detail === null || detail === void 0 ? void 0 : detail.template) || '<name>_<index>').trim() || '<name>_<index>';
        const startIndex = Number((detail === null || detail === void 0 ? void 0 : detail.startIndex) || 0);
        const selected = this.selectedNames.filter(n => !!this.spriteData.frames[n]);
        if (!selected.length) {
            return;
        }
        const selectedSet = new Set(selected);
        const taken = new Set(Object.keys(this.spriteData.frames).filter(n => !selectedSet.has(n)));
        const renamedOrder = [];
        const mapping = [];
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
        const rebuilt = {};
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
    pushHistory() {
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
        }
        catch { }
    }
    onOpenExportDialog() {
        this.exportDialogOpen = true;
        this.requestUpdate();
    }
    onOpenSplitDialog() {
        this.splitDialogOpen = true;
        this.requestUpdate();
    }
    onOpenConvertDialog() {
        this.convertDialogOpen = true;
        this.requestUpdate();
    }
    onOpenResizeDialog() {
        this.resizeDialogOpen = true;
        this.requestUpdate();
    }
    onOpenEditDialog() {
        this.editDialogOpen = true;
        this.requestUpdate();
    }
    onOpenSettingsDialog() {
        this.settingsDialogOpen = true;
        this.requestUpdate();
    }
    onSplitApply(detail) {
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
        let cols, rows, cellW, cellH;
        if (mode === 'cell') {
            cellW = Math.max(1, detail.cellW);
            cellH = Math.max(1, detail.cellH);
            cols = Math.max(1, Math.floor(imgW / cellW));
            rows = Math.max(1, Math.floor(imgH / cellH));
        }
        else {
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
    _renderSplitName(pattern, index, row, col) {
        return (pattern || 'frame_<index>')
            .replace(/<index>/g, String(index))
            .replace(/<auto_inc>/g, String(index))
            .replace(/<row>/g, String(row))
            .replace(/<col>/g, String(col));
    }
    onResizeApply(detail) {
        if (detail.mode === 'custom') {
            const spec = detail.customSpec.trim();
            if (spec) {
                this.vscode.postMessage({ type: 'smartResizeCustom', spec });
            }
        }
        else {
            const factor = detail.mode === '25' ? 0.25 : detail.mode === '50' ? 0.5 : 0.75;
            this.vscode.postMessage({ type: 'smartResize', factor });
        }
        this.resizeDialogOpen = false;
        this.requestUpdate();
    }
    uniqueFrameName(name, takenSet) {
        var _a, _b;
        if (!takenSet && !((_b = (_a = this.spriteData) === null || _a === void 0 ? void 0 : _a.frames) === null || _b === void 0 ? void 0 : _b[name])) {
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
    onSettingsLoadDefaults() {
        try {
            const raw = localStorage.getItem('SpriteEditor.Settings.defaults');
            if (raw) {
                this.applySettings(JSON.parse(raw));
            }
        }
        catch { }
        this.requestUpdate();
    }
    onSettingsSaveDefaults() {
        localStorage.setItem('SpriteEditor.Settings.defaults', JSON.stringify(this.currentSettings()));
        this.requestUpdate();
    }
    currentSettings() {
        return {
            showGuideline: this.showGuideline,
            showGrid: this.showGrid,
            gridSize: this.gridSize,
            backgroundColor: this.backgroundColor,
            undoMaxSteps: this.undoMaxSteps,
            exportFormat: this.exportFormat,
        };
    }
    applySettings(data) {
        if (typeof (data === null || data === void 0 ? void 0 : data.showGuideline) === 'boolean') {
            this.showGuideline = data.showGuideline;
        }
        if (typeof (data === null || data === void 0 ? void 0 : data.showGrid) === 'boolean') {
            this.showGrid = data.showGrid;
        }
        if (typeof (data === null || data === void 0 ? void 0 : data.gridSize) === 'number') {
            this.gridSize = Math.max(4, Math.min(256, Math.round(data.gridSize)));
        }
        if (typeof (data === null || data === void 0 ? void 0 : data.backgroundColor) === 'string' && data.backgroundColor.trim()) {
            this.backgroundColor = data.backgroundColor;
        }
        if (typeof (data === null || data === void 0 ? void 0 : data.undoMaxSteps) === 'number') {
            this.undoMaxSteps = Math.max(5, Math.min(500, Math.round(data.undoMaxSteps)));
        }
        if (typeof (data === null || data === void 0 ? void 0 : data.exportFormat) === 'string' && data.exportFormat.trim()) {
            this.exportFormat = data.exportFormat;
        }
    }
    onClearAllGuidelines() {
        this.clearGuidelinesNonce++;
        this.requestUpdate();
    }
    onAlign(e) {
        var _a, _b, _c;
        const alignType = e.detail;
        if (!((_a = this.spriteData) === null || _a === void 0 ? void 0 : _a.frames) || this.selectedNames.length < 2) {
            return;
        }
        this.pushHistory();
        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        for (const name of this.selectedNames) {
            const fr = (_b = this.spriteData.frames[name]) === null || _b === void 0 ? void 0 : _b.frame;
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
            const fr = (_c = this.spriteData.frames[name]) === null || _c === void 0 ? void 0 : _c.frame;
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
    onOpenUnpackDialog() {
        this.unpackDialogOpen = true;
        this.requestUpdate();
    }
    async onUnpackConfirm(detail) {
        var _a;
        if (!((_a = this.spriteData) === null || _a === void 0 ? void 0 : _a.frames) || !this.imageUri) {
            this.unpackDialogOpen = false;
            this.requestUpdate();
            return;
        }
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.src = this.imageUri;
        await new Promise(res => { img.onload = res; img.onerror = res; });
        const files = [];
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        for (const [name, val] of Object.entries(this.spriteData.frames)) {
            const fr = val.frame;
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
    onOpenScaleDialog() {
        var _a, _b, _c, _d, _e, _f;
        this.metaImageW = ((_c = (_b = (_a = this.spriteData) === null || _a === void 0 ? void 0 : _a.meta) === null || _b === void 0 ? void 0 : _b.size) === null || _c === void 0 ? void 0 : _c.w) || 0;
        this.metaImageH = ((_f = (_e = (_d = this.spriteData) === null || _d === void 0 ? void 0 : _d.meta) === null || _e === void 0 ? void 0 : _e.size) === null || _f === void 0 ? void 0 : _f.h) || 0;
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
    onScaleApply(detail) {
        var _a;
        const { newWidth, newHeight } = detail;
        if (!((_a = this.spriteData) === null || _a === void 0 ? void 0 : _a.frames)) {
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
SpriteEditorApp.styles = (0,lit__WEBPACK_IMPORTED_MODULE_0__.css) `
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
customElements.define('sprite-editor-app', SpriteEditorApp);


/***/ }),
/* 2 */
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CSSResult: () => (/* reexport safe */ lit_element_lit_element_js__WEBPACK_IMPORTED_MODULE_2__.CSSResult),
/* harmony export */   LitElement: () => (/* reexport safe */ lit_element_lit_element_js__WEBPACK_IMPORTED_MODULE_2__.LitElement),
/* harmony export */   ReactiveElement: () => (/* reexport safe */ lit_element_lit_element_js__WEBPACK_IMPORTED_MODULE_2__.ReactiveElement),
/* harmony export */   _$LE: () => (/* reexport safe */ lit_element_lit_element_js__WEBPACK_IMPORTED_MODULE_2__._$LE),
/* harmony export */   _$LH: () => (/* reexport safe */ lit_element_lit_element_js__WEBPACK_IMPORTED_MODULE_2__._$LH),
/* harmony export */   adoptStyles: () => (/* reexport safe */ lit_element_lit_element_js__WEBPACK_IMPORTED_MODULE_2__.adoptStyles),
/* harmony export */   css: () => (/* reexport safe */ lit_element_lit_element_js__WEBPACK_IMPORTED_MODULE_2__.css),
/* harmony export */   defaultConverter: () => (/* reexport safe */ lit_element_lit_element_js__WEBPACK_IMPORTED_MODULE_2__.defaultConverter),
/* harmony export */   getCompatibleStyle: () => (/* reexport safe */ lit_element_lit_element_js__WEBPACK_IMPORTED_MODULE_2__.getCompatibleStyle),
/* harmony export */   html: () => (/* reexport safe */ lit_element_lit_element_js__WEBPACK_IMPORTED_MODULE_2__.html),
/* harmony export */   isServer: () => (/* reexport safe */ lit_html_is_server_js__WEBPACK_IMPORTED_MODULE_3__.isServer),
/* harmony export */   mathml: () => (/* reexport safe */ lit_element_lit_element_js__WEBPACK_IMPORTED_MODULE_2__.mathml),
/* harmony export */   noChange: () => (/* reexport safe */ lit_element_lit_element_js__WEBPACK_IMPORTED_MODULE_2__.noChange),
/* harmony export */   notEqual: () => (/* reexport safe */ lit_element_lit_element_js__WEBPACK_IMPORTED_MODULE_2__.notEqual),
/* harmony export */   nothing: () => (/* reexport safe */ lit_element_lit_element_js__WEBPACK_IMPORTED_MODULE_2__.nothing),
/* harmony export */   render: () => (/* reexport safe */ lit_element_lit_element_js__WEBPACK_IMPORTED_MODULE_2__.render),
/* harmony export */   supportsAdoptingStyleSheets: () => (/* reexport safe */ lit_element_lit_element_js__WEBPACK_IMPORTED_MODULE_2__.supportsAdoptingStyleSheets),
/* harmony export */   svg: () => (/* reexport safe */ lit_element_lit_element_js__WEBPACK_IMPORTED_MODULE_2__.svg),
/* harmony export */   unsafeCSS: () => (/* reexport safe */ lit_element_lit_element_js__WEBPACK_IMPORTED_MODULE_2__.unsafeCSS)
/* harmony export */ });
/* harmony import */ var _lit_reactive_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3);
/* harmony import */ var lit_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5);
/* harmony import */ var lit_element_lit_element_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(6);
/* harmony import */ var lit_html_is_server_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(7);

//# sourceMappingURL=index.js.map


/***/ }),
/* 3 */
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CSSResult: () => (/* reexport safe */ _css_tag_js__WEBPACK_IMPORTED_MODULE_0__.CSSResult),
/* harmony export */   ReactiveElement: () => (/* binding */ y),
/* harmony export */   adoptStyles: () => (/* reexport safe */ _css_tag_js__WEBPACK_IMPORTED_MODULE_0__.adoptStyles),
/* harmony export */   css: () => (/* reexport safe */ _css_tag_js__WEBPACK_IMPORTED_MODULE_0__.css),
/* harmony export */   defaultConverter: () => (/* binding */ u),
/* harmony export */   getCompatibleStyle: () => (/* reexport safe */ _css_tag_js__WEBPACK_IMPORTED_MODULE_0__.getCompatibleStyle),
/* harmony export */   notEqual: () => (/* binding */ f),
/* harmony export */   supportsAdoptingStyleSheets: () => (/* reexport safe */ _css_tag_js__WEBPACK_IMPORTED_MODULE_0__.supportsAdoptingStyleSheets),
/* harmony export */   unsafeCSS: () => (/* reexport safe */ _css_tag_js__WEBPACK_IMPORTED_MODULE_0__.unsafeCSS)
/* harmony export */ });
/* harmony import */ var _css_tag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4);

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:i,defineProperty:e,getOwnPropertyDescriptor:h,getOwnPropertyNames:r,getOwnPropertySymbols:o,getPrototypeOf:n}=Object,a=globalThis,c=a.trustedTypes,l=c?c.emptyScript:"",p=a.reactiveElementPolyfillSupport,d=(t,s)=>t,u={toAttribute(t,s){switch(s){case Boolean:t=t?l:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,s){let i=t;switch(s){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},f=(t,s)=>!i(t,s),b={attribute:!0,type:String,converter:u,reflect:!1,useDefault:!1,hasChanged:f};Symbol.metadata??=Symbol("metadata"),a.litPropertyMetadata??=new WeakMap;class y extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=b){if(s.state&&(s.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=!0),this.elementProperties.set(t,s),!s.noAccessor){const i=Symbol(),h=this.getPropertyDescriptor(t,i,s);void 0!==h&&e(this.prototype,t,h)}}static getPropertyDescriptor(t,s,i){const{get:e,set:r}=h(this.prototype,t)??{get(){return this[s]},set(t){this[s]=t}};return{get:e,set(s){const h=e?.call(this);r?.call(this,s),this.requestUpdate(t,h,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??b}static _$Ei(){if(this.hasOwnProperty(d("elementProperties")))return;const t=n(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(d("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(d("properties"))){const t=this.properties,s=[...r(t),...o(t)];for(const i of s)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const s=litPropertyMetadata.get(t);if(void 0!==s)for(const[t,i]of s)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,s]of this.elementProperties){const i=this._$Eu(t,s);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){const i=[];if(Array.isArray(s)){const e=new Set(s.flat(1/0).reverse());for(const s of e)i.unshift((0,_css_tag_js__WEBPACK_IMPORTED_MODULE_0__.getCompatibleStyle)(s))}else void 0!==s&&i.push((0,_css_tag_js__WEBPACK_IMPORTED_MODULE_0__.getCompatibleStyle)(s));return i}static _$Eu(t,s){const i=s.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise((t=>this.enableUpdating=t)),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach((t=>t(this)))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return (0,_css_tag_js__WEBPACK_IMPORTED_MODULE_0__.adoptStyles)(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach((t=>t.hostConnected?.()))}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach((t=>t.hostDisconnected?.()))}attributeChangedCallback(t,s,i){this._$AK(t,i)}_$ET(t,s){const i=this.constructor.elementProperties.get(t),e=this.constructor._$Eu(t,i);if(void 0!==e&&!0===i.reflect){const h=(void 0!==i.converter?.toAttribute?i.converter:u).toAttribute(s,i.type);this._$Em=t,null==h?this.removeAttribute(e):this.setAttribute(e,h),this._$Em=null}}_$AK(t,s){const i=this.constructor,e=i._$Eh.get(t);if(void 0!==e&&this._$Em!==e){const t=i.getPropertyOptions(e),h="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:u;this._$Em=e;const r=h.fromAttribute(s,t.type);this[e]=r??this._$Ej?.get(e)??r,this._$Em=null}}requestUpdate(t,s,i){if(void 0!==t){const e=this.constructor,h=this[t];if(i??=e.getPropertyOptions(t),!((i.hasChanged??f)(h,s)||i.useDefault&&i.reflect&&h===this._$Ej?.get(t)&&!this.hasAttribute(e._$Eu(t,i))))return;this.C(t,s,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,s,{useDefault:i,reflect:e,wrapped:h},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??s??this[t]),!0!==h||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(s=void 0),this._$AL.set(t,s)),!0===e&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,s]of this._$Ep)this[t]=s;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[s,i]of t){const{wrapped:t}=i,e=this[s];!0!==t||this._$AL.has(s)||void 0===e||this.C(s,void 0,i,e)}}let t=!1;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach((t=>t.hostUpdate?.())),this.update(s)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(s)}willUpdate(t){}_$AE(t){this._$EO?.forEach((t=>t.hostUpdated?.())),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach((t=>this._$ET(t,this[t]))),this._$EM()}updated(t){}firstUpdated(t){}}y.elementStyles=[],y.shadowRootOptions={mode:"open"},y[d("elementProperties")]=new Map,y[d("finalized")]=new Map,p?.({ReactiveElement:y}),(a.reactiveElementVersions??=[]).push("2.1.1");
//# sourceMappingURL=reactive-element.js.map


/***/ }),
/* 4 */
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CSSResult: () => (/* binding */ n),
/* harmony export */   adoptStyles: () => (/* binding */ S),
/* harmony export */   css: () => (/* binding */ i),
/* harmony export */   getCompatibleStyle: () => (/* binding */ c),
/* harmony export */   supportsAdoptingStyleSheets: () => (/* binding */ e),
/* harmony export */   unsafeCSS: () => (/* binding */ r)
/* harmony export */ });
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s=Symbol(),o=new WeakMap;class n{constructor(t,e,o){if(this._$cssResult$=!0,o!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const s=this.t;if(e&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=o.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&o.set(s,t))}return t}toString(){return this.cssText}}const r=t=>new n("string"==typeof t?t:t+"",void 0,s),i=(t,...e)=>{const o=1===t.length?t[0]:e.reduce(((e,s,o)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[o+1]),t[0]);return new n(o,t,s)},S=(s,o)=>{if(e)s.adoptedStyleSheets=o.map((t=>t instanceof CSSStyleSheet?t:t.styleSheet));else for(const e of o){const o=document.createElement("style"),n=t.litNonce;void 0!==n&&o.setAttribute("nonce",n),o.textContent=e.cssText,s.appendChild(o)}},c=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return r(e)})(t):t;
//# sourceMappingURL=css-tag.js.map


/***/ }),
/* 5 */
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   _$LH: () => (/* binding */ Z),
/* harmony export */   html: () => (/* binding */ x),
/* harmony export */   mathml: () => (/* binding */ w),
/* harmony export */   noChange: () => (/* binding */ T),
/* harmony export */   nothing: () => (/* binding */ E),
/* harmony export */   render: () => (/* binding */ B),
/* harmony export */   svg: () => (/* binding */ b)
/* harmony export */ });
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,i=t.trustedTypes,s=i?i.createPolicy("lit-html",{createHTML:t=>t}):void 0,e="$lit$",h=`lit$${Math.random().toFixed(9).slice(2)}$`,o="?"+h,n=`<${o}>`,r=document,l=()=>r.createComment(""),c=t=>null===t||"object"!=typeof t&&"function"!=typeof t,a=Array.isArray,u=t=>a(t)||"function"==typeof t?.[Symbol.iterator],d="[ \t\n\f\r]",f=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,v=/-->/g,_=/>/g,m=RegExp(`>|${d}(?:([^\\s"'>=/]+)(${d}*=${d}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),p=/'/g,g=/"/g,$=/^(?:script|style|textarea|title)$/i,y=t=>(i,...s)=>({_$litType$:t,strings:i,values:s}),x=y(1),b=y(2),w=y(3),T=Symbol.for("lit-noChange"),E=Symbol.for("lit-nothing"),A=new WeakMap,C=r.createTreeWalker(r,129);function P(t,i){if(!a(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==s?s.createHTML(i):i}const V=(t,i)=>{const s=t.length-1,o=[];let r,l=2===i?"<svg>":3===i?"<math>":"",c=f;for(let i=0;i<s;i++){const s=t[i];let a,u,d=-1,y=0;for(;y<s.length&&(c.lastIndex=y,u=c.exec(s),null!==u);)y=c.lastIndex,c===f?"!--"===u[1]?c=v:void 0!==u[1]?c=_:void 0!==u[2]?($.test(u[2])&&(r=RegExp("</"+u[2],"g")),c=m):void 0!==u[3]&&(c=m):c===m?">"===u[0]?(c=r??f,d=-1):void 0===u[1]?d=-2:(d=c.lastIndex-u[2].length,a=u[1],c=void 0===u[3]?m:'"'===u[3]?g:p):c===g||c===p?c=m:c===v||c===_?c=f:(c=m,r=void 0);const x=c===m&&t[i+1].startsWith("/>")?" ":"";l+=c===f?s+n:d>=0?(o.push(a),s.slice(0,d)+e+s.slice(d)+h+x):s+h+(-2===d?i:x)}return[P(t,l+(t[s]||"<?>")+(2===i?"</svg>":3===i?"</math>":"")),o]};class N{constructor({strings:t,_$litType$:s},n){let r;this.parts=[];let c=0,a=0;const u=t.length-1,d=this.parts,[f,v]=V(t,s);if(this.el=N.createElement(f,n),C.currentNode=this.el.content,2===s||3===s){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(r=C.nextNode())&&d.length<u;){if(1===r.nodeType){if(r.hasAttributes())for(const t of r.getAttributeNames())if(t.endsWith(e)){const i=v[a++],s=r.getAttribute(t).split(h),e=/([.?@])?(.*)/.exec(i);d.push({type:1,index:c,name:e[2],strings:s,ctor:"."===e[1]?H:"?"===e[1]?I:"@"===e[1]?L:k}),r.removeAttribute(t)}else t.startsWith(h)&&(d.push({type:6,index:c}),r.removeAttribute(t));if($.test(r.tagName)){const t=r.textContent.split(h),s=t.length-1;if(s>0){r.textContent=i?i.emptyScript:"";for(let i=0;i<s;i++)r.append(t[i],l()),C.nextNode(),d.push({type:2,index:++c});r.append(t[s],l())}}}else if(8===r.nodeType)if(r.data===o)d.push({type:2,index:c});else{let t=-1;for(;-1!==(t=r.data.indexOf(h,t+1));)d.push({type:7,index:c}),t+=h.length-1}c++}}static createElement(t,i){const s=r.createElement("template");return s.innerHTML=t,s}}function S(t,i,s=t,e){if(i===T)return i;let h=void 0!==e?s._$Co?.[e]:s._$Cl;const o=c(i)?void 0:i._$litDirective$;return h?.constructor!==o&&(h?._$AO?.(!1),void 0===o?h=void 0:(h=new o(t),h._$AT(t,s,e)),void 0!==e?(s._$Co??=[])[e]=h:s._$Cl=h),void 0!==h&&(i=S(t,h._$AS(t,i.values),h,e)),i}class M{constructor(t,i){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=i}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:i},parts:s}=this._$AD,e=(t?.creationScope??r).importNode(i,!0);C.currentNode=e;let h=C.nextNode(),o=0,n=0,l=s[0];for(;void 0!==l;){if(o===l.index){let i;2===l.type?i=new R(h,h.nextSibling,this,t):1===l.type?i=new l.ctor(h,l.name,l.strings,this,t):6===l.type&&(i=new z(h,this,t)),this._$AV.push(i),l=s[++n]}o!==l?.index&&(h=C.nextNode(),o++)}return C.currentNode=r,e}p(t){let i=0;for(const s of this._$AV)void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,i),i+=s.strings.length-2):s._$AI(t[i])),i++}}class R{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,i,s,e){this.type=2,this._$AH=E,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=s,this.options=e,this._$Cv=e?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const i=this._$AM;return void 0!==i&&11===t?.nodeType&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=S(this,t,i),c(t)?t===E||null==t||""===t?(this._$AH!==E&&this._$AR(),this._$AH=E):t!==this._$AH&&t!==T&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):u(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==E&&c(this._$AH)?this._$AA.nextSibling.data=t:this.T(r.createTextNode(t)),this._$AH=t}$(t){const{values:i,_$litType$:s}=t,e="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=N.createElement(P(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===e)this._$AH.p(i);else{const t=new M(e,this),s=t.u(this.options);t.p(i),this.T(s),this._$AH=t}}_$AC(t){let i=A.get(t.strings);return void 0===i&&A.set(t.strings,i=new N(t)),i}k(t){a(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let s,e=0;for(const h of t)e===i.length?i.push(s=new R(this.O(l()),this.O(l()),this,this.options)):s=i[e],s._$AI(h),e++;e<i.length&&(this._$AR(s&&s._$AB.nextSibling,e),i.length=e)}_$AR(t=this._$AA.nextSibling,i){for(this._$AP?.(!1,!0,i);t!==this._$AB;){const i=t.nextSibling;t.remove(),t=i}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class k{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,i,s,e,h){this.type=1,this._$AH=E,this._$AN=void 0,this.element=t,this.name=i,this._$AM=e,this.options=h,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=E}_$AI(t,i=this,s,e){const h=this.strings;let o=!1;if(void 0===h)t=S(this,t,i,0),o=!c(t)||t!==this._$AH&&t!==T,o&&(this._$AH=t);else{const e=t;let n,r;for(t=h[0],n=0;n<h.length-1;n++)r=S(this,e[s+n],i,n),r===T&&(r=this._$AH[n]),o||=!c(r)||r!==this._$AH[n],r===E?t=E:t!==E&&(t+=(r??"")+h[n+1]),this._$AH[n]=r}o&&!e&&this.j(t)}j(t){t===E?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class H extends k{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===E?void 0:t}}class I extends k{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==E)}}class L extends k{constructor(t,i,s,e,h){super(t,i,s,e,h),this.type=5}_$AI(t,i=this){if((t=S(this,t,i,0)??E)===T)return;const s=this._$AH,e=t===E&&s!==E||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,h=t!==E&&(s===E||e);e&&this.element.removeEventListener(this.name,this,s),h&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class z{constructor(t,i,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=i,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){S(this,t)}}const Z={M:e,P:h,A:o,C:1,L:V,R:M,D:u,V:S,I:R,H:k,N:I,U:L,B:H,F:z},j=t.litHtmlPolyfillSupport;j?.(N,R),(t.litHtmlVersions??=[]).push("3.3.1");const B=(t,i,s)=>{const e=s?.renderBefore??i;let h=e._$litPart$;if(void 0===h){const t=s?.renderBefore??null;e._$litPart$=h=new R(i.insertBefore(l(),t),t,void 0,s??{})}return h._$AI(t),h};
//# sourceMappingURL=lit-html.js.map


/***/ }),
/* 6 */
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CSSResult: () => (/* reexport safe */ _lit_reactive_element__WEBPACK_IMPORTED_MODULE_0__.CSSResult),
/* harmony export */   LitElement: () => (/* binding */ i),
/* harmony export */   ReactiveElement: () => (/* reexport safe */ _lit_reactive_element__WEBPACK_IMPORTED_MODULE_0__.ReactiveElement),
/* harmony export */   _$LE: () => (/* binding */ n),
/* harmony export */   _$LH: () => (/* reexport safe */ lit_html__WEBPACK_IMPORTED_MODULE_1__._$LH),
/* harmony export */   adoptStyles: () => (/* reexport safe */ _lit_reactive_element__WEBPACK_IMPORTED_MODULE_0__.adoptStyles),
/* harmony export */   css: () => (/* reexport safe */ _lit_reactive_element__WEBPACK_IMPORTED_MODULE_0__.css),
/* harmony export */   defaultConverter: () => (/* reexport safe */ _lit_reactive_element__WEBPACK_IMPORTED_MODULE_0__.defaultConverter),
/* harmony export */   getCompatibleStyle: () => (/* reexport safe */ _lit_reactive_element__WEBPACK_IMPORTED_MODULE_0__.getCompatibleStyle),
/* harmony export */   html: () => (/* reexport safe */ lit_html__WEBPACK_IMPORTED_MODULE_1__.html),
/* harmony export */   mathml: () => (/* reexport safe */ lit_html__WEBPACK_IMPORTED_MODULE_1__.mathml),
/* harmony export */   noChange: () => (/* reexport safe */ lit_html__WEBPACK_IMPORTED_MODULE_1__.noChange),
/* harmony export */   notEqual: () => (/* reexport safe */ _lit_reactive_element__WEBPACK_IMPORTED_MODULE_0__.notEqual),
/* harmony export */   nothing: () => (/* reexport safe */ lit_html__WEBPACK_IMPORTED_MODULE_1__.nothing),
/* harmony export */   render: () => (/* reexport safe */ lit_html__WEBPACK_IMPORTED_MODULE_1__.render),
/* harmony export */   supportsAdoptingStyleSheets: () => (/* reexport safe */ _lit_reactive_element__WEBPACK_IMPORTED_MODULE_0__.supportsAdoptingStyleSheets),
/* harmony export */   svg: () => (/* reexport safe */ lit_html__WEBPACK_IMPORTED_MODULE_1__.svg),
/* harmony export */   unsafeCSS: () => (/* reexport safe */ _lit_reactive_element__WEBPACK_IMPORTED_MODULE_0__.unsafeCSS)
/* harmony export */ });
/* harmony import */ var _lit_reactive_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3);
/* harmony import */ var lit_html__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5);

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const s=globalThis;class i extends _lit_reactive_element__WEBPACK_IMPORTED_MODULE_0__.ReactiveElement{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=(0,lit_html__WEBPACK_IMPORTED_MODULE_1__.render)(r,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return lit_html__WEBPACK_IMPORTED_MODULE_1__.noChange}}i._$litElement$=!0,i["finalized"]=!0,s.litElementHydrateSupport?.({LitElement:i});const o=s.litElementPolyfillSupport;o?.({LitElement:i});const n={_$AK:(t,e,r)=>{t._$AK(e,r)},_$AL:t=>t._$AL};(s.litElementVersions??=[]).push("4.2.1");
//# sourceMappingURL=lit-element.js.map


/***/ }),
/* 7 */
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   isServer: () => (/* binding */ o)
/* harmony export */ });
/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const o=!1;
//# sourceMappingURL=is-server.js.map


/***/ }),
/* 8 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EditorToolbar: () => (/* binding */ EditorToolbar)
/* harmony export */ });
/* harmony import */ var lit__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2);

class EditorToolbar extends lit__WEBPACK_IMPORTED_MODULE_0__.LitElement {
    constructor() {
        super(...arguments);
        this.multiCount = 0;
        this.rectangleSelectEnabled = false;
        this.handMode = false;
        this.transformMode = false;
        this.guidelineToolMode = false;
        this.guidelineAddMode = 'both';
        this.createMode = false;
        this.selectMenuOpen = false;
        this.guidelineMenuOpen = false;
        this.duplicateMenuOpen = false;
        this.duplicateMargin = 0;
    }
    toggleSelectMenu(ev) {
        ev.stopPropagation();
        this.selectMenuOpen = !this.selectMenuOpen;
        if (this.selectMenuOpen) {
            this.guidelineMenuOpen = false;
        }
        this.requestUpdate();
    }
    toggleGuidelineMenu(ev) {
        ev.stopPropagation();
        this.guidelineMenuOpen = !this.guidelineMenuOpen;
        if (this.guidelineMenuOpen) {
            this.selectMenuOpen = false;
            this.duplicateMenuOpen = false;
        }
        this.requestUpdate();
    }
    toggleDuplicateMenu(ev) {
        ev.stopPropagation();
        this.duplicateMenuOpen = !this.duplicateMenuOpen;
        if (this.duplicateMenuOpen) {
            this.selectMenuOpen = false;
            this.guidelineMenuOpen = false;
        }
        this.requestUpdate();
    }
    dispatchDuplicate(mode, direction) {
        this.dispatchEvent(new CustomEvent('duplicate-frame', { detail: { mode, direction, margin: this.duplicateMargin } }));
        this.closeMenus();
    }
    closeMenus() {
        if (!this.selectMenuOpen && !this.guidelineMenuOpen && !this.duplicateMenuOpen) {
            return;
        }
        this.selectMenuOpen = false;
        this.guidelineMenuOpen = false;
        this.duplicateMenuOpen = false;
        this.requestUpdate();
    }
    render() {
        return (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
      <div class="rows" @click=${() => this.closeMenus()}>
        <div class="row">
          <div class="group">
            <button @click=${() => this.dispatchEvent(new CustomEvent('undo'))}>↶</button>
            <button @click=${() => this.dispatchEvent(new CustomEvent('redo'))}>↷</button>
          </div>
          <div class="group">
            <button title="Save (Ctrl+S)" @click=${() => this.dispatchEvent(new CustomEvent('save'))}>💾 Save</button>
            <button title="Export frames" @click=${() => this.dispatchEvent(new CustomEvent('open-export-dialog'))}>📤 Export</button>
          </div>
          <div class="group">
            <button title="Add frame" @click=${() => this.dispatchEvent(new CustomEvent('add-frame'))}>➕</button>
            <button title="Delete selected frame" @click=${() => this.dispatchEvent(new CustomEvent('delete-frame'))}>🗑️</button>
            <div class="split" @click=${(e) => e.stopPropagation()}>
              <button class="main" title="Duplicate selected frame in place" @click=${() => this.dispatchDuplicate('inplace')}>📄</button>
              <button class="caret" title="Duplicate options" @click=${(e) => this.toggleDuplicateMenu(e)}>▾</button>
              ${this.duplicateMenuOpen ? (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `<div class="menu">
                <button @click=${() => this.dispatchDuplicate('inplace')}>In Place</button>
                <button @click=${() => this.dispatchDuplicate('direction', 'left')}>Left</button>
                <button @click=${() => this.dispatchDuplicate('direction', 'right')}>Right</button>
                <button @click=${() => this.dispatchDuplicate('direction', 'up')}>Up</button>
                <button @click=${() => this.dispatchDuplicate('direction', 'down')}>Down</button>
                <div style="display:flex;align-items:center;gap:8px;padding:6px 8px;border-top:1px solid var(--vscode-editorWidget-border);margin-top:2px;">
                  <label style="font-size:12px;color:var(--vscode-descriptionForeground);">Margin</label>
                  <input type="number" style="width:78px;" .value=${String(this.duplicateMargin)} @input=${(e) => { this.duplicateMargin = parseInt(e.target.value || '0', 10) || 0; }}>
                </div>
              </div>` : lit__WEBPACK_IMPORTED_MODULE_0__.nothing}
            </div>
          </div>
          <div class="spacer"></div>
          <div class="group">
            <button title="Settings" @click=${() => this.dispatchEvent(new CustomEvent('open-settings'))}>⚙️ Settings</button>
            <button title="Help" @click=${() => this.dispatchEvent(new CustomEvent('open-help'))}>❓ Help</button>
          </div>
        </div>

        <div class="row">
          <div class="group">
          <button title="Create Mode: draw new frames on canvas" class=${this.createMode ? 'active' : ''} @click=${() => this.dispatchEvent(new CustomEvent('toggle-create-mode'))}>✏️ Create</button>
            <button title="Toggle mode" class=${this.handMode ? 'active' : ''} @click=${() => this.dispatchEvent(new CustomEvent('mode-toggle'))}>✋</button>
            <button title="Transform mode: move/rotate/scale selected frames" class=${this.transformMode ? 'active' : ''} @click=${() => this.dispatchEvent(new CustomEvent('toggle-transform-mode'))}>🧭 Transform</button>
            ${this.multiCount > 1 ? (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `<button title="Batch rename selected frames" @click=${() => this.dispatchEvent(new CustomEvent('open-batch-rename'))}>🏷 Rename</button>` : lit__WEBPACK_IMPORTED_MODULE_0__.nothing}
            <div class="split" @click=${(e) => e.stopPropagation()}>
              <button title="Guideline tool: left click add guide, right click remove nearest" class="main ${this.guidelineToolMode ? 'active' : ''}" @click=${() => this.dispatchEvent(new CustomEvent('toggle-guideline-tool'))}>📏 Guideline</button>
              <button class="caret" title="Guideline options" @click=${(e) => this.toggleGuidelineMenu(e)}>▾</button>
              ${this.guidelineMenuOpen ? (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `<div class="menu">
                  <button class=${this.guidelineAddMode === 'x' ? 'checked' : ''} @click=${() => { this.dispatchEvent(new CustomEvent('set-guideline-add-mode', { detail: 'x' })); this.closeMenus(); }}>Add X line</button>
                  <button class=${this.guidelineAddMode === 'y' ? 'checked' : ''} @click=${() => { this.dispatchEvent(new CustomEvent('set-guideline-add-mode', { detail: 'y' })); this.closeMenus(); }}>Add Y line</button>
                  <button class=${this.guidelineAddMode === 'both' ? 'checked' : ''} @click=${() => { this.dispatchEvent(new CustomEvent('set-guideline-add-mode', { detail: 'both' })); this.closeMenus(); }}>Both</button>
                </div>` : lit__WEBPACK_IMPORTED_MODULE_0__.nothing}
            </div>
            <div class="split" @click=${(e) => e.stopPropagation()}>
              <button title="Toggle rectangle multi-select" class="main ${this.rectangleSelectEnabled ? 'active' : ''}" @click=${() => this.dispatchEvent(new CustomEvent('toggle-rect-select'))}>▭ Select tool</button>
              <button class="caret" title="Selection options" @click=${(e) => this.toggleSelectMenu(e)}>▾</button>
              ${this.selectMenuOpen ? (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `<div class="menu">
                  <button @click=${() => { this.dispatchEvent(new CustomEvent('select-all')); this.closeMenus(); }}>Select all</button>
                  <button @click=${() => { this.dispatchEvent(new CustomEvent('deselect-all')); this.closeMenus(); }}>Deselect all</button>
                </div>` : lit__WEBPACK_IMPORTED_MODULE_0__.nothing}
            </div>
            
          </div>
          <div class="group">
            <button title="Scale to fit PNG" @click=${() => this.dispatchEvent(new CustomEvent('scale-to-png'))}>📐 Scale</button>
            <button title="Unpack frames to PNG files" @click=${() => this.dispatchEvent(new CustomEvent('open-unpack-dialog'))}>🗂️ Unpack</button>
            <button title="Split image into grid frames" @click=${() => this.dispatchEvent(new CustomEvent('open-split-dialog'))}>🧩 Split/Grid</button>
            <button title="Image edit tools" @click=${() => this.dispatchEvent(new CustomEvent('open-edit-dialog'))}>🧪 Edit Image</button>
          </div>
          <div class="spacer"></div>
          ${this.multiCount > 1 ? (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `<div class="group">
              <label>Align:</label>
              <button title="Align Left" aria-label="Align Left" @click=${() => this.dispatchEvent(new CustomEvent('align', { detail: 'left' }))}>↤</button>
              <button title="Align Horizontal Center" aria-label="Align Horizontal Center" @click=${() => this.dispatchEvent(new CustomEvent('align', { detail: 'center' }))}>↔</button>
              <button title="Align Right" aria-label="Align Right" @click=${() => this.dispatchEvent(new CustomEvent('align', { detail: 'right' }))}>↦</button>
              <button title="Align Top" aria-label="Align Top" @click=${() => this.dispatchEvent(new CustomEvent('align', { detail: 'top' }))}>↥</button>
              <button title="Align Vertical Center" aria-label="Align Vertical Center" @click=${() => this.dispatchEvent(new CustomEvent('align', { detail: 'middle' }))}>↕</button>
              <button title="Align Bottom" aria-label="Align Bottom" @click=${() => this.dispatchEvent(new CustomEvent('align', { detail: 'bottom' }))}>↧</button>
            </div>` : lit__WEBPACK_IMPORTED_MODULE_0__.nothing}
        </div>
      </div>
    `;
    }
}
EditorToolbar.properties = {
    multiCount: { type: Number },
    rectangleSelectEnabled: { type: Boolean },
    handMode: { type: Boolean },
    transformMode: { type: Boolean },
    guidelineToolMode: { type: Boolean },
    guidelineAddMode: { type: String },
    createMode: { type: Boolean }
};
EditorToolbar.styles = (0,lit__WEBPACK_IMPORTED_MODULE_0__.css) `
    :host {
      display:block;
      padding:6px 8px;
      background:var(--vscode-toolbar-background, var(--vscode-editor-background));
      border-bottom:1px solid var(--vscode-editorGroup-border);
      font-size:13px;
    }
    .rows {
      display:flex;
      flex-direction:column;
      gap:6px;
    }
    .row {
      display:flex;
      align-items:center;
      min-width:0;
      gap:8px;
    }
    .group {
      display:inline-flex;
      gap:6px;
      align-items:center;
    }
    .spacer { flex:1 1 auto; min-width:0; }
    button {
      padding:4px 6px;
      border:1px solid var(--vscode-editorWidget-border);
      background:var(--vscode-editor-background);
      color:var(--vscode-editor-foreground);
      border-radius:3px;
      cursor:pointer;
      font-size:inherit;
    }
    button:hover { background:var(--vscode-button-hoverBackground); }
    /* Active toggles use a light-blue tint */
    button.active {
      background: rgba(0,122,204,0.18);
      border-color: rgba(0,122,204,0.35);
    }
    .split {
      position: relative;
      display: inline-flex;
      align-items: stretch;
    }
    .split .main {
      border-top-right-radius: 0;
      border-bottom-right-radius: 0;
      border-right: none;
    }
    .split .caret {
      border-top-left-radius: 0;
      border-bottom-left-radius: 0;
      min-width: 20px;
      padding: 0 6px;
      font-size: 11px;
      line-height: 1;
    }
    .menu {
      position: absolute;
      top: calc(100% + 4px);
      right: 0;
      min-width: 150px;
      background: var(--vscode-editor-background);
      border: 1px solid var(--vscode-editorWidget-border);
      border-radius: 4px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.35);
      z-index: 30;
      padding: 4px;
      display: grid;
      gap: 2px;
    }
    .menu button {
      text-align: left;
      border: 1px solid transparent;
      background: transparent;
      border-radius: 3px;
      padding: 6px 8px;
      min-height: 28px;
    }
    .menu button:hover {
      background: var(--vscode-list-hoverBackground, rgba(127,127,127,0.14));
      border-color: var(--vscode-editorWidget-border);
    }
    .menu button.checked::before {
      content: '✓ ';
      color: var(--vscode-textLink-foreground, #4da3ff);
      font-weight: 700;
    }
  `;
customElements.define('editor-toolbar', EditorToolbar);


/***/ }),
/* 9 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OutlinePanel: () => (/* binding */ OutlinePanel)
/* harmony export */ });
/* harmony import */ var lit__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2);
// The webview runs as an ES module in the browser context. The IDE's TS
// server may still treat the workspace as CommonJS which yields TS1479.
// Suppress the editor-only diagnostic here; the webview build uses
// `tsconfig.webview.json` (ESNext) and compiles correctly.
// @ts-ignore

class OutlinePanel extends lit__WEBPACK_IMPORTED_MODULE_0__.LitElement {
    constructor() {
        super(...arguments);
        this.selectedName = null;
        this.hoveredName = null;
        this.selectedNames = [];
        // inline rename state
        this.renamingName = null;
        this.renamingValue = null;
        this.searchText = '';
        // index for keyboard navigation
        this.selectedIndex = -1;
        this.frames = {};
    }
    render() {
        const allNames = Object.keys(this.frames || {});
        const filteredNames = this.searchText
            ? allNames.filter(name => name.toLowerCase().includes(this.searchText.toLowerCase()))
            : allNames;
        return (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
      <div class="panel" tabindex="0" @keydown=${this.onKeyDown} @focus=${() => this.onFocus()}>
        <div class="panel-top">
          <div class="panel-title">Frames</div>
          <div class="count-chip">${filteredNames.length}</div>
        </div>
        <ul class="list">
          ${filteredNames.map((name, idx) => {
            var _a, _b, _c, _d, _e, _f, _g, _h;
            return (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
            <li
              class="${this.selectedNames.includes(name) ? 'selected' : (name === this.hoveredName ? 'hover' : '')} ${((_b = (_a = this.frames) === null || _a === void 0 ? void 0 : _a[name]) === null || _b === void 0 ? void 0 : _b.locked) ? 'locked' : ''} ${((_d = (_c = this.frames) === null || _c === void 0 ? void 0 : _c[name]) === null || _d === void 0 ? void 0 : _d.hidden) ? 'hidden' : ''}"
              @click=${(e) => this.onClick(name, e)}
              @dblclick=${() => this.onDblClick(name)}
              title="${this._frameTitle(name)}"
              data-index="${idx}"
            >
              <div class="row">
                <div class="name">
                  ${this.renamingName === name
                ? (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `<input class="rename-input" id="rename" .value=${this.renamingValue || name} @keydown=${(ev) => this.onRenameKey(ev, name)} @blur=${() => this.commitRename(name)} />`
                : this._trimName(name)}
                </div>
                <div class="actions">
                  ${((_f = (_e = this.frames) === null || _e === void 0 ? void 0 : _e[name]) === null || _f === void 0 ? void 0 : _f.hidden)
                ? (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `<button class="icon-button" title="Show frame" @click=${(e) => { e.stopPropagation(); this.dispatchEvent(new CustomEvent('toggle-visibility', { detail: name })); }}>👁‍🗨</button>`
                : (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `<button class="icon-button" title="Hide frame" @click=${(e) => { e.stopPropagation(); this.dispatchEvent(new CustomEvent('toggle-visibility', { detail: name })); }}>👁</button>`}
                  ${((_h = (_g = this.frames) === null || _g === void 0 ? void 0 : _g[name]) === null || _h === void 0 ? void 0 : _h.locked)
                ? (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `<button class="icon-button" title="Unlock frame" @click=${(e) => { e.stopPropagation(); this.dispatchEvent(new CustomEvent('toggle-lock', { detail: name })); }}>🔓</button>`
                : (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `<button class="icon-button" title="Lock frame" @click=${(e) => { e.stopPropagation(); this.dispatchEvent(new CustomEvent('toggle-lock', { detail: name })); }}>🔒</button>`}
                </div>
              </div>
            </li>
          `;
        })}
        </ul>
      </div>
    `;
    }
    _frameTitle(name) {
        var _a, _b;
        try {
            const f = (_b = (_a = this.frames) === null || _a === void 0 ? void 0 : _a[name]) === null || _b === void 0 ? void 0 : _b.frame;
            if (f) {
                return `${name} — ${f.w}x${f.h} @ ${f.x},${f.y}`;
            }
        }
        catch (e) { }
        return name;
    }
    _trimName(name) {
        if (!name) {
            return '';
        }
        return name.length > 80 ? `${name.slice(0, 77)}...` : name;
    }
    onClick(name, e) {
        var _a, _b, _c;
        // update selectedIndex for keyboard navigation
        const idx = Number((_c = (_b = (_a = e.currentTarget) === null || _a === void 0 ? void 0 : _a.dataset) === null || _b === void 0 ? void 0 : _b.index) !== null && _c !== void 0 ? _c : -1);
        if (!isNaN(idx)) {
            this.selectedIndex = idx;
        }
        this.dispatchEvent(new CustomEvent('select-frame', { detail: { name, ctrl: e.ctrlKey || e.metaKey, shift: e.shiftKey } }));
    }
    onDblClick(name) {
        // start inline rename
        this.renamingName = name;
        this.renamingValue = name;
        this.requestUpdate();
        // after render, focus input
        setTimeout(() => {
            var _a;
            const el = (_a = this.shadowRoot) === null || _a === void 0 ? void 0 : _a.getElementById('rename');
            if (el) {
                el.focus();
                el.select();
            }
        }, 50);
    }
    onRenameKey(ev, oldName) {
        if (ev.key === 'Enter') {
            this.commitRename(oldName);
        }
        else if (ev.key === 'Escape') {
            this.cancelRename();
        }
    }
    commitRename(oldName) {
        var _a;
        const input = (_a = this.shadowRoot) === null || _a === void 0 ? void 0 : _a.getElementById('rename');
        if (!input) {
            this.renamingName = null;
            this.renamingValue = null;
            this.requestUpdate();
            return;
        }
        const newName = input.value.trim();
        this.renamingName = null;
        this.renamingValue = null;
        if (newName && newName !== oldName) {
            this.dispatchEvent(new CustomEvent('rename-frame', { detail: { oldName, newName } }));
        }
        this.requestUpdate();
    }
    cancelRename() {
        this.renamingName = null;
        this.renamingValue = null;
        this.requestUpdate();
    }
    onFocus() {
        // ensure selectedIndex tracks selectedName
        const names = Object.keys(this.frames || {});
        if (this.selectedName) {
            const idx = names.indexOf(this.selectedName);
            this.selectedIndex = idx;
        }
        else if (names.length) {
            this.selectedIndex = 0;
        }
    }
    onKeyDown(ev) {
        const allNames = Object.keys(this.frames || {});
        const names = this.searchText
            ? allNames.filter(name => name.toLowerCase().includes(this.searchText.toLowerCase()))
            : allNames;
        if (!names.length) {
            return;
        }
        if (ev.key === 'ArrowDown') {
            ev.preventDefault();
            this.selectedIndex = Math.min(names.length - 1, this.selectedIndex + 1);
            const name = names[this.selectedIndex];
            this.dispatchEvent(new CustomEvent('select-frame', { detail: name }));
            this.requestUpdate();
        }
        else if (ev.key === 'ArrowUp') {
            ev.preventDefault();
            this.selectedIndex = Math.max(0, this.selectedIndex - 1);
            const name = names[this.selectedIndex];
            this.dispatchEvent(new CustomEvent('select-frame', { detail: name }));
            this.requestUpdate();
        }
        else if (ev.key === 'Enter') {
            const name = names[this.selectedIndex];
            this.dispatchEvent(new CustomEvent('select-frame', { detail: name }));
        }
        else if (ev.key === 'Delete') {
            const name = names[this.selectedIndex];
            this.dispatchEvent(new CustomEvent('delete-frame', { detail: name }));
        }
        else if (ev.key === 'F2') {
            const name = names[this.selectedIndex];
            this.renamingName = name;
            this.renamingValue = name;
            this.requestUpdate();
            setTimeout(() => { var _a; const el = (_a = this.shadowRoot) === null || _a === void 0 ? void 0 : _a.getElementById('rename'); if (el) {
                el.focus();
                el.select();
            } }, 50);
        }
    }
}
OutlinePanel.properties = {
    frames: { type: Object },
    selectedName: { type: String },
    hoveredName: { type: String },
    selectedNames: { type: Array },
    searchText: { type: String },
};
OutlinePanel.styles = (0,lit__WEBPACK_IMPORTED_MODULE_0__.css) `
    :host {
      display: block;
      height: 100%;
      min-height: 0;
      overflow: hidden;
      box-sizing: border-box;
    }
    .panel {
      height: 100%;
      min-height: 0;
      display: flex;
      flex-direction: column;
      padding: 8px;
      box-sizing: border-box;
      gap: 8px;
    }
    .panel-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex: 0 0 auto;
    }
    .panel-title {
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.02em;
      text-transform: uppercase;
      color: var(--vscode-descriptionForeground);
    }
    .count-chip {
      display: inline-flex;
      align-items: center;
      padding: 4px 8px;
      border-radius: 999px;
      border: 1px solid var(--vscode-editorWidget-border);
      background: var(--vscode-badge-background, rgba(127,127,127,0.12));
      color: var(--vscode-badge-foreground, var(--vscode-foreground));
      font-size: 11px;
    }
    .list {
      list-style: none;
      padding: 0;
      margin: 0;
      flex: 1 1 auto;
      min-height: 0;
      overflow: auto;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    li {
      padding: 3px 6px;
      cursor: pointer;
      border-radius: 6px;
      border: 1px solid transparent;
      background: transparent;
    }
    li.selected {
      background: rgba(0,122,204,0.12);
      border-color: rgba(0,122,204,0.22);
    }
    li.hover { background: rgba(255,170,0,0.08); }
    li.locked { opacity: 0.7; }
    li.hidden { opacity: 0.45; }
    .row {
      display: flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
    }
    .name {
      min-width: 0;
      flex: 1 1 auto;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 12px;
    }
    .actions {
      margin-left: auto;
      display: inline-flex;
      align-items: center;
      justify-content: flex-end;
      gap: 4px;
      flex: 0 0 auto;
    }
    .icon-button {
      width: 20px;
      height: 20px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: 5px;
      border: 1px solid transparent;
      background: transparent;
      color: inherit;
      cursor: pointer;
      padding: 0;
      flex: 0 0 auto;
    }
    .icon-button:hover {
      background: rgba(127,127,127,0.14);
      border-color: var(--vscode-editorWidget-border);
    }
    .rename-input {
      width: 100%;
      min-width: 0;
      box-sizing: border-box;
      border: 1px solid var(--vscode-input-border, var(--vscode-editorWidget-border));
      background: var(--vscode-input-background);
      color: var(--vscode-input-foreground);
      border-radius: 6px;
      padding: 4px 6px;
      min-height: 24px;
      font-size: 12px;
    }
  `;
customElements.define('outline-panel', OutlinePanel);


/***/ }),
/* 10 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PropertiesPanel: () => (/* binding */ PropertiesPanel)
/* harmony export */ });
/* harmony import */ var lit__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2);

class PropertiesPanel extends lit__WEBPACK_IMPORTED_MODULE_0__.LitElement {
    constructor() {
        super(...arguments);
        this.frame = null;
        this.selectedNames = [];
        this.frames = {};
        this.createMode = false;
        this.createPattern = 'frame_<auto_inc>';
        this._focusRequested = false;
        this._previewImage = null;
        this._animationMode = false;
        this._animationPlaying = false;
        this._animationSpeed = '1';
        this._animationFrameIndex = 0;
        this._animationSource = 'selected';
        this._animationPattern = '';
    }
    render() {
        const createBar = this.createMode ? (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
      <div class="create-card">
        <div class="create-head">
          <strong>✏️ Create Mode</strong>
          <span class="hint">Auto naming</span>
        </div>
        <label class="subtle" style="display:block;margin-bottom:4px;">New name pattern</label>
        <input class="create-input" .value=${this.createPattern}
          @input=${(e) => this.dispatchEvent(new CustomEvent('update-create-pattern', { detail: e.target.value, bubbles: true, composed: true }))}>
        <div class="hint" style="margin-top:6px;">Use &lt;auto_inc&gt; for the running index, for example <strong>frame_&lt;auto_inc&gt;</strong>.</div>
      </div>` : lit__WEBPACK_IMPORTED_MODULE_0__.nothing;
        if (this.selectedNames.length === 0) {
            return (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
        <div class="panel">
          ${createBar}
          <div class="empty-card">
            <div class="empty-icon">🧩</div>
            <h3 class="section-title">Frame Properties</h3>
            <div>No frame selected</div>
            <div class="subtle">Select a frame on the canvas or in the outline to inspect and edit it.</div>
          </div>
        </div>
      `;
        }
        if (this.selectedNames.length > 1) {
            return (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
        <div class="panel">
          ${createBar}
          <h3 class="section-title">Frame Properties</h3>
          ${this.renderPreviewCard()}
          <div class="multi-card">
            <div class="card-head">
              <strong>🧱 Multi Selection</strong>
              <span class="subtle">${this.selectedNames.length} frames</span>
            </div>
            <div class="subtle">Only values you enter will be applied to all selected frames.</div>
            <form @submit=${this.applyChanges}>
              <div class="field-grid">
                <div class="field">
                  <label for="x">↔️ X</label>
                  <input id="x" type="number" .value=${this._commonValue('x') || ''}>
                </div>
                <div class="field">
                  <label for="y">↕️ Y</label>
                  <input id="y" type="number" .value=${this._commonValue('y') || ''}>
                </div>
                <div class="field">
                  <label for="w">📏 Width</label>
                  <input id="w" type="number" .value=${this._commonValue('w') || ''}>
                </div>
                <div class="field">
                  <label for="h">📐 Height</label>
                  <input id="h" type="number" .value=${this._commonValue('h') || ''}>
                </div>
              </div>
              <div class="actions">
                <button class="primary-button" type="submit">✨ Apply To Selection</button>
              </div>
            </form>
          </div>
        </div>
      `;
        }
        // single selection
        if (!this.frame) {
            return (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
        <div class="panel">
          ${createBar}
          <div class="empty-card">
            <div class="empty-icon">🧩</div>
            <h3 class="section-title">Frame Properties</h3>
            <div>No frame data available</div>
          </div>
        </div>
      `;
        }
        const f = this.frame.frame;
        return (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
      <div class="panel">
        ${createBar}
        <h3 class="section-title">Frame Properties</h3>
        ${this.renderPreviewCard()}
        <div class="form-card">
          <div class="card-head">
            <strong>🧾 Values</strong>
            <span class="subtle">Edit and apply</span>
          </div>
          <form @submit=${this.applyChanges}>
            <div class="field-grid">
              <div class="field full">
                <label for="name">🏷️ Name</label>
                <input id="name" .value=${this.frame.name || ''}>
              </div>
              <div class="field">
                <label for="x">↔️ X</label>
                <input id="x" type="number" .value=${f.x}>
              </div>
              <div class="field">
                <label for="y">↕️ Y</label>
                <input id="y" type="number" .value=${f.y}>
              </div>
              <div class="field">
                <label for="w">📏 Width</label>
                <input id="w" type="number" .value=${f.w}>
              </div>
              <div class="field">
                <label for="h">📐 Height</label>
                <input id="h" type="number" .value=${f.h}>
              </div>
            </div>
            <div class="actions">
              <button class="primary-button" type="submit">💾 Apply Changes</button>
            </div>
          </form>
        </div>
      </div>
    `;
    }
    renderPreviewCard() {
        var _a;
        const previewFrame = this.getCurrentPreviewFrame();
        const list = this.getAnimationFrames();
        const speed = parseFloat(this._animationSpeed) || 1;
        return (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
      <div class="preview-card">
        <div class="card-head">
          <strong>🖼️ Preview</strong>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="subtle">${(previewFrame === null || previewFrame === void 0 ? void 0 : previewFrame.name) || ((_a = this.frame) === null || _a === void 0 ? void 0 : _a.name) || 'Unnamed frame'}</span>
            <button @click=${() => this.toggleAnimationMode()}>
              ${this._animationMode ? 'Animation: On' : 'Animation: Off'}
            </button>
          </div>
        </div>
        <div class="preview-stage">
          <canvas id="previewCanvas" class="preview-canvas" width="160" height="160"></canvas>
        </div>
        <div class="preview-stats">
          ${previewFrame ? (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
            <span class="stat-chip">📍 ${previewFrame.frame.x}, ${previewFrame.frame.y}</span>
            <span class="stat-chip">📐 ${previewFrame.frame.w} × ${previewFrame.frame.h}</span>
          ` : lit__WEBPACK_IMPORTED_MODULE_0__.nothing}
          ${this.imageWidth && this.imageHeight ? (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `<span class="stat-chip">🗂️ ${this.imageWidth} × ${this.imageHeight}</span>` : lit__WEBPACK_IMPORTED_MODULE_0__.nothing}
        </div>

        ${this._animationMode ? (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
          <div style="display:grid;gap:8px;">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <label class="subtle">Frames:</label>
              <select .value=${this._animationSource} @change=${(e) => this.onAnimationSourceChange(e.target.value)}>
                <option value="selected">Current Selected Frames</option>
                <option value="pattern">By Name Pattern</option>
              </select>
              ${this._animationSource === 'pattern' ? (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
                <input
                  style="min-width:160px;"
                  placeholder="Pattern: run_*"
                  .value=${this._animationPattern}
                  @input=${(e) => this.onAnimationPatternChange(e.target.value)}
                >
              ` : lit__WEBPACK_IMPORTED_MODULE_0__.nothing}
              <span class="subtle">${list.length} frame(s)</span>
            </div>

            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;border-top:1px solid var(--vscode-editorWidget-border);padding-top:8px;">
              <button @click=${() => this.togglePlayPause()} ?disabled=${list.length <= 1}>${this._animationPlaying ? '⏸ Pause' : '▶ Play'}</button>
              <button @click=${() => this.stopAnimation()}>⏹ Stop</button>
              <label class="subtle">Speed</label>
              <select .value=${this._animationSpeed} @change=${(e) => this.onSpeedChange(e.target.value)}>
                <option value="0.25">0.25x</option>
                <option value="0.5">0.5x</option>
                <option value="1">1x</option>
                <option value="1.5">1.5x</option>
                <option value="2">2x</option>
                <option value="3">3x</option>
              </select>
              <input
                style="flex:1 1 auto;min-width:120px;"
                type="range"
                min="0"
                .max=${String(Math.max(0, list.length - 1))}
                .value=${String(Math.min(this._animationFrameIndex, Math.max(0, list.length - 1)))}
                @input=${(e) => this.onSliderChange(parseInt(e.target.value, 10) || 0)}
              >
              <span class="subtle">${Math.min(this._animationFrameIndex + 1, Math.max(1, list.length))}/${Math.max(1, list.length)}</span>
              <span class="subtle">${speed.toFixed(speed % 1 === 0 ? 0 : 2)}x</span>
            </div>
          </div>
        ` : lit__WEBPACK_IMPORTED_MODULE_0__.nothing}
      </div>
    `;
    }
    applyChanges(ev) {
        var _a, _b, _c;
        ev.preventDefault();
        if (this.selectedNames.length === 0) {
            return;
        }
        if (this.selectedNames.length > 1) {
            // multi-edit
            const xEl = this.shadowRoot.getElementById('x');
            const yEl = this.shadowRoot.getElementById('y');
            const wEl = this.shadowRoot.getElementById('w');
            const hEl = this.shadowRoot.getElementById('h');
            const updates = [];
            for (const name of this.selectedNames) {
                const fr = (_b = (_a = this.frames) === null || _a === void 0 ? void 0 : _a[name]) === null || _b === void 0 ? void 0 : _b.frame;
                if (fr) {
                    const newFrame = { ...fr };
                    if (xEl.value !== '') {
                        newFrame.x = parseInt(xEl.value) || fr.x;
                    }
                    if (yEl.value !== '') {
                        newFrame.y = parseInt(yEl.value) || fr.y;
                    }
                    if (wEl.value !== '') {
                        newFrame.w = parseInt(wEl.value) || fr.w;
                    }
                    if (hEl.value !== '') {
                        newFrame.h = parseInt(hEl.value) || fr.h;
                    }
                    updates.push({ oldName: name, name, frame: newFrame });
                }
            }
            for (const update of updates) {
                this.dispatchEvent(new CustomEvent('apply-frame', { detail: update }));
            }
        }
        else {
            // single edit
            const nameEl = this.shadowRoot.getElementById('name');
            const xEl = this.shadowRoot.getElementById('x');
            const yEl = this.shadowRoot.getElementById('y');
            const wEl = this.shadowRoot.getElementById('w');
            const hEl = this.shadowRoot.getElementById('h');
            const newData = {
                oldName: (_c = this.frame) === null || _c === void 0 ? void 0 : _c.name,
                name: nameEl.value,
                frame: { x: parseInt(xEl.value) || 0, y: parseInt(yEl.value) || 0, w: parseInt(wEl.value) || 1, h: parseInt(hEl.value) || 1 }
            };
            this.dispatchEvent(new CustomEvent('apply-frame', { detail: newData }));
        }
    }
    // Called by parent to focus the name input for quick rename
    focusName() {
        const nameEl = this.shadowRoot.getElementById('name');
        if (nameEl) {
            nameEl.focus();
            nameEl.select();
            return true;
        }
        // if not rendered yet, request focus after update
        this._focusRequested = true;
        this.requestUpdate();
        return false;
    }
    updated() {
        if (this._focusRequested) {
            this._focusRequested = false;
            const nameEl = this.shadowRoot.getElementById('name');
            if (nameEl) {
                nameEl.focus();
                nameEl.select();
            }
        }
        this.drawPreview();
        this.syncAnimationPlayback();
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        this.clearAnimationTimer();
    }
    _commonValue(prop) {
        if (!this.selectedNames.length) {
            return null;
        }
        const frames = this.selectedNames.map(name => { var _a, _b; return (_b = (_a = this.frames) === null || _a === void 0 ? void 0 : _a[name]) === null || _b === void 0 ? void 0 : _b.frame; }).filter(f => f);
        if (!frames.length) {
            return null;
        }
        const first = frames[0][prop];
        return frames.every(f => f[prop] === first) ? first : null;
    }
    async drawPreview() {
        var _a;
        const canvas = (_a = this.shadowRoot) === null || _a === void 0 ? void 0 : _a.getElementById('previewCanvas');
        const previewFrame = this.getCurrentPreviewFrame();
        const frame = previewFrame === null || previewFrame === void 0 ? void 0 : previewFrame.frame;
        if (!canvas || !frame) {
            return;
        }
        const ctx = canvas.getContext('2d');
        if (!ctx) {
            return;
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = 'rgba(127,127,127,0.08)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        if (!this.imageUri) {
            this.drawPreviewFallback(ctx, canvas, frame);
            return;
        }
        try {
            const img = await this.getPreviewImage();
            if (!img || !img.naturalWidth || !img.naturalHeight) {
                this.drawPreviewFallback(ctx, canvas, frame);
                return;
            }
            const srcX = Math.max(0, Math.floor(frame.x || 0));
            const srcY = Math.max(0, Math.floor(frame.y || 0));
            const srcW = Math.max(1, Math.min(Math.floor(frame.w || 1), img.naturalWidth - srcX));
            const srcH = Math.max(1, Math.min(Math.floor(frame.h || 1), img.naturalHeight - srcY));
            const scale = Math.min((canvas.width - 16) / srcW, (canvas.height - 16) / srcH);
            const drawW = Math.max(1, Math.floor(srcW * scale));
            const drawH = Math.max(1, Math.floor(srcH * scale));
            const dx = Math.floor((canvas.width - drawW) / 2);
            const dy = Math.floor((canvas.height - drawH) / 2);
            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(img, srcX, srcY, srcW, srcH, dx, dy, drawW, drawH);
            ctx.strokeStyle = 'rgba(255,255,255,0.4)';
            ctx.strokeRect(dx + 0.5, dy + 0.5, drawW - 1, drawH - 1);
            if (this._animationMode) {
                ctx.fillStyle = 'rgba(0,0,0,0.5)';
                ctx.fillRect(4, 4, Math.min(canvas.width - 8, 92), 20);
                ctx.fillStyle = '#ffffff';
                ctx.font = '11px sans-serif';
                const frames = this.getAnimationFrames();
                const total = Math.max(1, frames.length);
                const idx = Math.min(this._animationFrameIndex + 1, total);
                ctx.fillText(`${previewFrame.name} (${idx}/${total})`, 8, 18);
            }
        }
        catch {
            this.drawPreviewFallback(ctx, canvas, frame);
        }
    }
    getCurrentPreviewFrame() {
        var _a, _b, _c, _d;
        if (this._animationMode) {
            const list = this.getAnimationFrames();
            if (!list.length) {
                return ((_a = this.frame) === null || _a === void 0 ? void 0 : _a.name) && ((_b = this.frame) === null || _b === void 0 ? void 0 : _b.frame) ? { name: this.frame.name, frame: this.frame.frame } : null;
            }
            const idx = Math.max(0, Math.min(this._animationFrameIndex, list.length - 1));
            return list[idx];
        }
        if (((_c = this.frame) === null || _c === void 0 ? void 0 : _c.name) && ((_d = this.frame) === null || _d === void 0 ? void 0 : _d.frame)) {
            return { name: this.frame.name, frame: this.frame.frame };
        }
        return null;
    }
    getAnimationFrames() {
        var _a, _b;
        const allEntries = Object.entries(this.frames || {}).map(([name, value]) => ({
            name,
            frame: value === null || value === void 0 ? void 0 : value.frame,
            hidden: !!(value === null || value === void 0 ? void 0 : value.hidden),
            locked: !!(value === null || value === void 0 ? void 0 : value.locked),
        })).filter(item => !!item.frame && !item.hidden);
        let selected;
        if (this._animationSource === 'selected') {
            const selectedSet = new Set(this.selectedNames || []);
            selected = allEntries
                .filter(item => selectedSet.has(item.name))
                .map(item => ({ name: item.name, frame: item.frame }));
            if (!selected.length && ((_a = this.frame) === null || _a === void 0 ? void 0 : _a.name) && ((_b = this.frame) === null || _b === void 0 ? void 0 : _b.frame)) {
                selected = [{ name: this.frame.name, frame: this.frame.frame }];
            }
        }
        else {
            const regex = this.createPatternRegex(this._animationPattern.trim());
            selected = allEntries
                .filter(item => regex.test(item.name))
                .map(item => ({ name: item.name, frame: item.frame }));
        }
        selected.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }));
        return selected;
    }
    createPatternRegex(pattern) {
        if (!pattern) {
            return /.*/;
        }
        const escaped = pattern
            .replace(/[.+^${}()|[\]\\]/g, '\\$&')
            .replace(/\*/g, '.*')
            .replace(/\?/g, '.');
        return new RegExp(`^${escaped}$`, 'i');
    }
    toggleAnimationMode() {
        this._animationMode = !this._animationMode;
        if (!this._animationMode) {
            this.stopAnimation();
        }
        else {
            this._animationFrameIndex = 0;
            this.syncAnimationPlayback();
        }
        this.requestUpdate();
    }
    onAnimationSourceChange(source) {
        this._animationSource = source;
        this._animationFrameIndex = 0;
        this.syncAnimationPlayback();
        this.requestUpdate();
    }
    onAnimationPatternChange(pattern) {
        this._animationPattern = pattern;
        this._animationFrameIndex = 0;
        this.syncAnimationPlayback();
        this.requestUpdate();
    }
    togglePlayPause() {
        if (this.getAnimationFrames().length <= 1) {
            this._animationPlaying = false;
            this.clearAnimationTimer();
            this.requestUpdate();
            return;
        }
        this._animationPlaying = !this._animationPlaying;
        this.syncAnimationPlayback();
        this.requestUpdate();
    }
    stopAnimation() {
        this._animationPlaying = false;
        this._animationFrameIndex = 0;
        this.clearAnimationTimer();
        this.requestUpdate();
    }
    onSpeedChange(speed) {
        this._animationSpeed = speed;
        this.syncAnimationPlayback();
        this.requestUpdate();
    }
    onSliderChange(index) {
        this._animationFrameIndex = index;
        this.requestUpdate();
    }
    syncAnimationPlayback() {
        const frameCount = this.getAnimationFrames().length;
        if (!this._animationMode || !this._animationPlaying || frameCount <= 1) {
            this.clearAnimationTimer();
            this._animationFrameIndex = Math.max(0, Math.min(this._animationFrameIndex, Math.max(0, frameCount - 1)));
            return;
        }
        const speed = Math.max(0.1, parseFloat(this._animationSpeed) || 1);
        const baseFps = 8;
        const intervalMs = Math.max(16, Math.floor(1000 / (baseFps * speed)));
        const activeInterval = this._animationTimerInterval;
        if (this._animationTimer !== undefined && activeInterval === intervalMs) {
            return;
        }
        this.clearAnimationTimer();
        this._animationTimerInterval = intervalMs;
        this._animationTimer = window.setInterval(() => {
            const list = this.getAnimationFrames();
            if (!this._animationPlaying || list.length <= 1) {
                this.clearAnimationTimer();
                return;
            }
            this._animationFrameIndex = (this._animationFrameIndex + 1) % list.length;
            this.requestUpdate();
        }, intervalMs);
    }
    clearAnimationTimer() {
        if (this._animationTimer !== undefined) {
            clearInterval(this._animationTimer);
            this._animationTimer = undefined;
        }
    }
    drawPreviewFallback(ctx, canvas, frame) {
        const srcW = Math.max(1, Number(frame.w) || 1);
        const srcH = Math.max(1, Number(frame.h) || 1);
        const scale = Math.min((canvas.width - 24) / srcW, (canvas.height - 24) / srcH);
        const drawW = Math.max(1, Math.floor(srcW * scale));
        const drawH = Math.max(1, Math.floor(srcH * scale));
        const dx = Math.floor((canvas.width - drawW) / 2);
        const dy = Math.floor((canvas.height - drawH) / 2);
        ctx.fillStyle = 'rgba(0,122,204,0.16)';
        ctx.fillRect(dx, dy, drawW, drawH);
        ctx.strokeStyle = '#007acc';
        ctx.lineWidth = 2;
        ctx.strokeRect(dx + 0.5, dy + 0.5, drawW - 1, drawH - 1);
    }
    async getPreviewImage() {
        if (!this.imageUri) {
            return null;
        }
        if (this._previewImage && this._previewImageSrc === this.imageUri) {
            return this._previewImage;
        }
        const img = new Image();
        img.src = this.imageUri;
        await new Promise(resolve => {
            img.onload = () => resolve(true);
            img.onerror = () => resolve(false);
        });
        this._previewImage = img;
        this._previewImageSrc = this.imageUri;
        return img;
    }
}
PropertiesPanel.properties = {
    frame: { type: Object },
    selectedNames: { type: Array },
    frames: { type: Object },
    imageUri: { type: String },
    imageWidth: { type: Number },
    imageHeight: { type: Number },
    createMode: { type: Boolean },
    createPattern: { type: String }
};
PropertiesPanel.styles = (0,lit__WEBPACK_IMPORTED_MODULE_0__.css) `
    :host {
      display: block;
      padding: 12px;
      width: 300px;
      box-sizing: border-box;
      color: var(--vscode-foreground);
    }
    .panel {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .section-title {
      margin: 0;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.02em;
      text-transform: uppercase;
      color: var(--vscode-descriptionForeground);
    }
    .create-card,
    .preview-card,
    .form-card,
    .multi-card,
    .empty-card {
      border: 1px solid var(--vscode-editorWidget-border);
      border-radius: 8px;
      background: color-mix(in srgb, var(--vscode-editor-background) 92%, white 8%);
      padding: 12px;
      box-sizing: border-box;
    }
    .create-card {
      background: rgba(0, 204, 68, 0.08);
    }
    .create-head,
    .card-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 10px;
    }
    .create-head strong,
    .card-head strong {
      font-size: 14px;
    }
    .hint,
    .subtle,
    .meta-line {
      font-size: 12px;
      color: var(--vscode-descriptionForeground);
    }
    .create-input,
    .field input {
      width: 100%;
      box-sizing: border-box;
      border: 1px solid var(--vscode-input-border, var(--vscode-editorWidget-border));
      background: var(--vscode-input-background);
      color: var(--vscode-input-foreground);
      border-radius: 6px;
      padding: 8px 10px;
      min-height: 34px;
    }
    .preview-card {
      display: grid;
      gap: 10px;
    }
    .preview-stage {
      min-height: 128px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid var(--vscode-editorWidget-border);
      border-radius: 8px;
      background:
        linear-gradient(45deg, rgba(255,255,255,0.04) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.04) 75%),
        linear-gradient(45deg, rgba(255,255,255,0.04) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.04) 75%),
        var(--vscode-editor-background);
      background-size: 16px 16px;
      background-position: 0 0, 8px 8px;
      overflow: hidden;
    }
    .preview-canvas {
      max-width: 100%;
      max-height: 160px;
      image-rendering: pixelated;
      image-rendering: crisp-edges;
    }
    .preview-stats {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .stat-chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 9px;
      border-radius: 999px;
      border: 1px solid var(--vscode-editorWidget-border);
      background: var(--vscode-badge-background, rgba(127,127,127,0.12));
      color: var(--vscode-badge-foreground, var(--vscode-foreground));
      font-size: 12px;
    }
    .form-card,
    .multi-card {
      display: grid;
      gap: 12px;
    }
    .field-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }
    .field {
      display: grid;
      gap: 6px;
    }
    .field.full {
      grid-column: 1 / -1;
    }
    .field label {
      font-size: 12px;
      font-weight: 600;
      color: var(--vscode-descriptionForeground);
    }
    .actions {
      display: flex;
      justify-content: flex-end;
    }
    .primary-button {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      border: 1px solid color-mix(in srgb, var(--vscode-button-background) 70%, black 30%);
      border-radius: 8px;
      background: var(--vscode-button-background);
      color: var(--vscode-button-foreground);
      min-height: 36px;
      padding: 0 14px;
      cursor: pointer;
      font-weight: 600;
    }
    .primary-button:hover {
      background: var(--vscode-button-hoverBackground);
    }
    .empty-card {
      display: grid;
      gap: 6px;
      text-align: center;
      justify-items: center;
      padding-block: 20px;
    }
    .empty-icon {
      font-size: 24px;
    }
  `;
customElements.define('properties-panel', PropertiesPanel);


/***/ }),
/* 11 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SpriteCanvas: () => (/* binding */ SpriteCanvas)
/* harmony export */ });
/* harmony import */ var lit__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2);
/* harmony import */ var _utils_sprite_canvas_geometry__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12);


class SpriteCanvas extends lit__WEBPACK_IMPORTED_MODULE_0__.LitElement {
    constructor() {
        super(...arguments);
        this.data = null;
        this.selectedName = null;
        this.selectedNames = [];
        this.rectangleSelectEnabled = false;
        this.createMode = false;
        this.transformMode = false;
        this.showGrid = true;
        this.showGuideline = false;
        this.gridSize = 20;
        this.backgroundColor = '#1e1e1e';
        this.guidelineToolMode = false;
        this.guidelineAddMode = 'both';
        this.clearGuidelinesNonce = 0;
        this.lastClearGuidelinesNonce = 0;
        this.vGuides = [];
        this.hGuides = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.dragStart = null;
        this.isDragging = false;
        this.dragMode = 'select';
        this.createRectPreview = null;
        this.resizeHandle = null;
        this.rotationCenter = null;
        this.rotateStartAngle = 0;
        this.hoveredName = null;
        this.img = null;
        // for group transforms
        this.groupBoxInitial = null;
        this.initialFramesSnapshot = {};
        this.changedFrames = new Set();
    }
    render() {
        const gs = Math.max(4, this.gridSize || 20);
        const bg = this.backgroundColor || '#1e1e1e';
        const style = this.showGrid
            ? `background-color:${bg};background-image:linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px);background-size:${gs}px ${gs}px, ${gs}px ${gs}px;`
            : `background-color:${bg};background-image:none;`;
        return (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `<div class="viewport" style="${style}"><canvas id="cv"></canvas></div>`;
    }
    firstUpdated() {
        this.canvas = this.shadowRoot.getElementById('cv');
        this.ctx = this.canvas.getContext('2d');
        this.canvas.addEventListener('mousedown', this.onMouseDown.bind(this));
        this.canvas.addEventListener('mousemove', this.onMouseMove.bind(this));
        this.canvas.addEventListener('mouseup', this.onMouseUp.bind(this));
        this.canvas.addEventListener('mouseleave', this.onMouseLeave.bind(this));
        this.canvas.addEventListener('contextmenu', (ev) => {
            if (this.guidelineToolMode) {
                ev.preventDefault();
            }
        });
        this.draw();
    }
    async draw() {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j;
        if (!this.canvas || !this.ctx) {
            return;
        }
        const c = this.canvas;
        // size canvas to image/document size if available, otherwise fit host
        const docW = ((_a = this.img) === null || _a === void 0 ? void 0 : _a.naturalWidth) || ((_d = (_c = (_b = this.data) === null || _b === void 0 ? void 0 : _b.meta) === null || _c === void 0 ? void 0 : _c.size) === null || _d === void 0 ? void 0 : _d.w) || this.clientWidth;
        const docH = ((_e = this.img) === null || _e === void 0 ? void 0 : _e.naturalHeight) || ((_h = (_g = (_f = this.data) === null || _f === void 0 ? void 0 : _f.meta) === null || _g === void 0 ? void 0 : _g.size) === null || _h === void 0 ? void 0 : _h.h) || this.clientHeight;
        c.width = docW;
        c.height = docH;
        this.ctx.clearRect(0, 0, c.width, c.height);
        if (this.imageUri) {
            if (!this.img) {
                this.img = new Image();
                this.img.src = this.imageUri;
                await new Promise(res => { this.img.onload = res; this.img.onerror = res; });
            }
            if (this.img) {
                this.ctx.drawImage(this.img, 0, 0);
            }
        }
        if (this.data && this.data.frames) {
            for (const [name, f] of Object.entries(this.data.frames)) {
                const meta = f;
                // skip hidden frames
                if (meta.hidden) {
                    continue;
                }
                const fr = meta.frame;
                if (meta.locked) {
                    this.ctx.setLineDash([]);
                    this.ctx.strokeStyle = '#888';
                    this.ctx.lineWidth = 2;
                }
                else if (this.selectedNames.includes(name)) {
                    this.ctx.setLineDash([]);
                    this.ctx.strokeStyle = '#ff8800';
                    this.ctx.lineWidth = 3;
                }
                else if (name === this.hoveredName) {
                    this.ctx.setLineDash([6, 4]);
                    this.ctx.strokeStyle = '#ffaa00';
                    this.ctx.lineWidth = 2;
                }
                else {
                    this.ctx.setLineDash([]);
                    this.ctx.strokeStyle = '#007acc';
                    this.ctx.lineWidth = 2;
                }
                this.ctx.strokeRect(fr.x, fr.y, fr.w, fr.h);
            }
            // draw transform box / handles for selection
            if (this.selectedNames && this.selectedNames.length) {
                const bbox = (0,_utils_sprite_canvas_geometry__WEBPACK_IMPORTED_MODULE_1__.computeSelectionBBox)((_j = this.data) === null || _j === void 0 ? void 0 : _j.frames, this.selectedNames);
                if (bbox) {
                    this.ctx.setLineDash([4, 4]);
                    this.ctx.strokeStyle = '#ff8800';
                    this.ctx.lineWidth = 1.5;
                    this.ctx.strokeRect(bbox.left, bbox.top, bbox.right - bbox.left, bbox.bottom - bbox.top);
                    // draw handles
                    const handles = (0,_utils_sprite_canvas_geometry__WEBPACK_IMPORTED_MODULE_1__.handlesForBBox)(bbox);
                    for (const h of handles) {
                        this.ctx.setLineDash([]);
                        this.ctx.fillStyle = '#fff';
                        this.ctx.strokeStyle = '#ff8800';
                        this.ctx.lineWidth = 1;
                        this.ctx.beginPath();
                        this.ctx.rect(h.x - 6, h.y - 6, 12, 12);
                        this.ctx.fill();
                        this.ctx.stroke();
                    }
                    if (this.transformMode) {
                        const rh = (0,_utils_sprite_canvas_geometry__WEBPACK_IMPORTED_MODULE_1__.rotateHandleForBBox)(bbox);
                        this.ctx.beginPath();
                        this.ctx.fillStyle = '#fff';
                        this.ctx.strokeStyle = '#ff8800';
                        this.ctx.lineWidth = 1.5;
                        this.ctx.arc(rh.x, rh.y, 6, 0, Math.PI * 2);
                        this.ctx.fill();
                        this.ctx.stroke();
                        this.ctx.beginPath();
                        this.ctx.moveTo((bbox.left + bbox.right) / 2, bbox.top);
                        this.ctx.lineTo(rh.x, rh.y);
                        this.ctx.strokeStyle = '#ff8800';
                        this.ctx.stroke();
                    }
                }
            }
            this.ctx.setLineDash([]);
        }
        // draw selection rectangle if dragging a selection
        if (this.isDragging && this.dragMode === 'select' && this.dragStart) {
            const sx = this.dragStart.x;
            const sy = this.dragStart.y;
            const ex = this.mouseX;
            const ey = this.mouseY;
            const minX = Math.min(sx, ex);
            const minY = Math.min(sy, ey);
            const w = Math.abs(ex - sx);
            const h = Math.abs(ey - sy);
            this.ctx.setLineDash([4, 4]);
            this.ctx.strokeStyle = '#00aa00';
            this.ctx.lineWidth = 1.5;
            this.ctx.strokeRect(minX, minY, w, h);
        }
        // draw create mode preview rect
        if (this.createMode && this.createRectPreview) {
            const cr = this.createRectPreview;
            this.ctx.setLineDash([4, 4]);
            this.ctx.strokeStyle = '#00cc44';
            this.ctx.lineWidth = 2;
            this.ctx.fillStyle = 'rgba(0, 204, 68, 0.12)';
            this.ctx.fillRect(cr.x, cr.y, cr.w, cr.h);
            this.ctx.strokeRect(cr.x, cr.y, cr.w, cr.h);
            this.ctx.setLineDash([]);
        }
        if (this.showGuideline) {
            for (const gx of this.vGuides) {
                this.ctx.setLineDash([4, 4]);
                this.ctx.strokeStyle = 'rgba(0,255,255,0.45)';
                this.ctx.lineWidth = 1;
                this.ctx.beginPath();
                this.ctx.moveTo(gx, 0);
                this.ctx.lineTo(gx, c.height);
                this.ctx.stroke();
            }
            for (const gy of this.hGuides) {
                this.ctx.setLineDash([4, 4]);
                this.ctx.strokeStyle = 'rgba(0,255,255,0.45)';
                this.ctx.lineWidth = 1;
                this.ctx.beginPath();
                this.ctx.moveTo(0, gy);
                this.ctx.lineTo(c.width, gy);
                this.ctx.stroke();
            }
            this.ctx.setLineDash([4, 4]);
            this.ctx.strokeStyle = 'rgba(255,255,255,0.25)';
            this.ctx.lineWidth = 1;
            this.ctx.beginPath();
            this.ctx.moveTo(this.mouseX, 0);
            this.ctx.lineTo(this.mouseX, c.height);
            this.ctx.moveTo(0, this.mouseY);
            this.ctx.lineTo(c.width, this.mouseY);
            this.ctx.stroke();
            this.ctx.setLineDash([]);
        }
        // update cursor
        if (this.canvas) {
            if (this.createMode) {
                this.canvas.style.cursor = 'crosshair';
            }
            else if (this.transformMode) {
                this.canvas.style.cursor = 'grab';
            }
            else if (this.guidelineToolMode) {
                this.canvas.style.cursor = 'crosshair';
            }
            else {
                this.canvas.style.cursor = '';
            }
        }
    }
    onMouseMove(ev) {
        var _a;
        if (!this.canvas) {
            return;
        }
        const rect = this.canvas.getBoundingClientRect();
        const x = Math.round((ev.clientX - rect.left));
        const y = Math.round((ev.clientY - rect.top));
        this.mouseX = x;
        this.mouseY = y;
        if (this.dragStart && !this.isDragging) {
            const dx = Math.abs(x - this.dragStart.x);
            const dy = Math.abs(y - this.dragStart.y);
            if (dx > 3 || dy > 3) {
                this.isDragging = true;
            }
        }
        // Create mode: update preview rect while dragging
        if (this.dragMode === 'create' && this.isDragging && this.dragStart) {
            const sx = this.dragStart.x, sy = this.dragStart.y;
            this.createRectPreview = { x: Math.min(sx, x), y: Math.min(sy, y), w: Math.abs(x - sx), h: Math.abs(y - sy) };
            this.requestUpdate();
            return;
        }
        if (!this.data || !this.data.frames) {
            return;
        }
        if (this.isDragging && this.dragMode === 'select') {
            // Draw rectangle
            this.requestUpdate();
        }
        else if (this.rectangleSelectEnabled) {
            // When rectangle-select mode is enabled, do not perform hover or other per-frame interactions
            // and ignore move/resize handling — selection-only via rectangle drag is allowed.
            return;
        }
        else if (this.isDragging && this.dragMode === 'rotate') {
            if (!this.dragStart || !this.rotationCenter) {
                return;
            }
            const center = this.rotationCenter;
            const angle = Math.atan2(y - center.y, x - center.x);
            const delta = angle - this.rotateStartAngle;
            for (const name of this.selectedNames) {
                const orig = this.initialFramesSnapshot[name];
                if (!orig) {
                    continue;
                }
                const pts = [
                    { x: orig.x, y: orig.y },
                    { x: orig.x + orig.w, y: orig.y },
                    { x: orig.x + orig.w, y: orig.y + orig.h },
                    { x: orig.x, y: orig.y + orig.h }
                ].map(p => (0,_utils_sprite_canvas_geometry__WEBPACK_IMPORTED_MODULE_1__.rotatePoint)(p, center, delta));
                const xs = pts.map(p => p.x);
                const ys = pts.map(p => p.y);
                const minX = Math.min(...xs);
                const maxX = Math.max(...xs);
                const minY = Math.min(...ys);
                const maxY = Math.max(...ys);
                const fr = this.data.frames[name].frame;
                fr.x = Math.round(minX);
                fr.y = Math.round(minY);
                fr.w = Math.max(1, Math.round(maxX - minX));
                fr.h = Math.max(1, Math.round(maxY - minY));
                this.changedFrames.add(name);
            }
            this.requestUpdate();
        }
        else if (this.isDragging && (this.dragMode === 'move' || this.dragMode === 'resize')) {
            // Update frame position/size based on initial snapshot for stable transforms
            if (!this.dragStart) {
                return;
            }
            const dx = x - this.dragStart.x;
            const dy = y - this.dragStart.y;
            if (this.selectedNames.length > 1) {
                // group move/resize
                if (this.dragMode === 'move') {
                    for (const name of this.selectedNames) {
                        const fr = this.data.frames[name].frame;
                        const orig = this.initialFramesSnapshot[name];
                        fr.x = orig.x + dx;
                        fr.y = orig.y + dy;
                        this.changedFrames.add(name);
                    }
                }
                else if (this.dragMode === 'resize' && this.groupBoxInitial && this.resizeHandle) {
                    const gb = this.groupBoxInitial;
                    const startW = gb.right - gb.left;
                    const startH = gb.bottom - gb.top;
                    let scaleX = 1, scaleY = 1;
                    switch (this.resizeHandle) {
                        case 'nw':
                            scaleX = (startW - dx) / startW;
                            scaleY = (startH - dy) / startH;
                            break;
                        case 'n':
                            scaleY = (startH - dy) / startH;
                            break;
                        case 'ne':
                            scaleX = (startW + dx) / startW;
                            scaleY = (startH - dy) / startH;
                            break;
                        case 'e':
                            scaleX = (startW + dx) / startW;
                            break;
                        case 'se':
                            scaleX = (startW + dx) / startW;
                            scaleY = (startH + dy) / startH;
                            break;
                        case 's':
                            scaleY = (startH + dy) / startH;
                            break;
                        case 'sw':
                            scaleX = (startW - dx) / startW;
                            scaleY = (startH + dy) / startH;
                            break;
                        case 'w':
                            scaleX = (startW - dx) / startW;
                            break;
                    }
                    // clamp scales
                    if (!isFinite(scaleX) || scaleX <= 0) {
                        scaleX = 0.01;
                    }
                    if (!isFinite(scaleY) || scaleY <= 0) {
                        scaleY = 0.01;
                    }
                    const originX = gb.left;
                    const originY = gb.top;
                    for (const name of this.selectedNames) {
                        const orig = this.initialFramesSnapshot[name];
                        const relX = orig.x - originX;
                        const relY = orig.y - originY;
                        const newX = originX + relX * scaleX;
                        const newY = originY + relY * scaleY;
                        const newW = Math.max(1, Math.round(orig.w * scaleX));
                        const newH = Math.max(1, Math.round(orig.h * scaleY));
                        const fr = this.data.frames[name].frame;
                        fr.x = Math.round(newX);
                        fr.y = Math.round(newY);
                        fr.w = newW;
                        fr.h = newH;
                        this.changedFrames.add(name);
                    }
                }
            }
            else {
                const name = this.selectedNames[0];
                const fr = (_a = this.data.frames[name]) === null || _a === void 0 ? void 0 : _a.frame;
                if (fr) {
                    if (this.dragMode === 'move') {
                        const orig = this.initialFramesSnapshot[name] || { x: fr.x, y: fr.y };
                        fr.x = orig.x + dx;
                        fr.y = orig.y + dy;
                        this.changedFrames.add(name);
                    }
                    else if (this.dragMode === 'resize' && this.resizeHandle) {
                        const orig = this.initialFramesSnapshot[name] || { x: fr.x, y: fr.y, w: fr.w, h: fr.h };
                        switch (this.resizeHandle) {
                            case 'nw':
                                fr.x = orig.x + dx;
                                fr.y = orig.y + dy;
                                fr.w = orig.w - dx;
                                fr.h = orig.h - dy;
                                break;
                            case 'n':
                                fr.y = orig.y + dy;
                                fr.h = orig.h - dy;
                                break;
                            case 'ne':
                                fr.y = orig.y + dy;
                                fr.w = orig.w + dx;
                                fr.h = orig.h - dy;
                                break;
                            case 'e':
                                fr.w = orig.w + dx;
                                break;
                            case 'se':
                                fr.w = orig.w + dx;
                                fr.h = orig.h + dy;
                                break;
                            case 's':
                                fr.h = orig.h + dy;
                                break;
                            case 'sw':
                                fr.x = orig.x + dx;
                                fr.w = orig.w - dx;
                                fr.h = orig.h + dy;
                                break;
                            case 'w':
                                fr.x = orig.x + dx;
                                fr.w = orig.w - dx;
                                break;
                        }
                        if (fr.w < 1) {
                            fr.w = 1;
                        }
                        if (fr.h < 1) {
                            fr.h = 1;
                        }
                        this.changedFrames.add(name);
                    }
                }
            }
            this.requestUpdate();
        }
        else {
            // Hover detection (disabled in rectangle-select or transform mode)
            if (this.rectangleSelectEnabled) {
                return;
            }
            if (this.transformMode) {
                return;
            }
            const names = Object.keys(this.data.frames || {});
            let found = null;
            // choose topmost non-locked, non-hidden frame
            for (let i = names.length - 1; i >= 0; i--) {
                const name = names[i];
                const meta = this.data.frames[name];
                if (!meta || meta.hidden) {
                    continue;
                }
                if (meta.locked) {
                    continue;
                }
                const fr = meta.frame;
                if (x >= fr.x && x <= fr.x + fr.w && y >= fr.y && y <= fr.y + fr.h) {
                    found = name;
                    break;
                }
            }
            if (found !== this.hoveredName) {
                this.hoveredName = found;
                this.dispatchEvent(new CustomEvent('hover-frame', { detail: found }));
                this.requestUpdate();
            }
        }
    }
    onMouseLeave() {
        // don't dispatch hover events when rectangle select is enabled
        if (this.rectangleSelectEnabled) {
            this.hoveredName = null;
            this.requestUpdate();
            return;
        }
        if (this.hoveredName) {
            this.hoveredName = null;
            this.dispatchEvent(new CustomEvent('hover-frame', { detail: null }));
            this.requestUpdate();
        }
    }
    onClick(ev) {
        if (!this.canvas || !this.data || !this.data.frames) {
            return;
        }
        if (this.transformMode) {
            return;
        }
        const rect = this.canvas.getBoundingClientRect();
        const x = Math.round((ev.clientX - rect.left));
        const y = Math.round((ev.clientY - rect.top));
        // find topmost non-hidden, non-locked frame containing point (last drawn)
        const names = Object.keys(this.data.frames || {});
        for (let i = names.length - 1; i >= 0; i--) {
            const name = names[i];
            const meta = this.data.frames[name];
            if (!meta || meta.hidden) {
                continue;
            }
            if (meta.locked) {
                continue;
            }
            const fr = meta.frame;
            if (x >= fr.x && x <= fr.x + fr.w && y >= fr.y && y <= fr.y + fr.h) {
                this.dispatchEvent(new CustomEvent('select-frame', { detail: { name, ctrl: ev.ctrlKey || ev.metaKey, shift: ev.shiftKey } }));
                return;
            }
        }
    }
    onMouseDown(ev) {
        var _a, _b;
        if (!this.canvas) {
            return;
        }
        const rect = this.canvas.getBoundingClientRect();
        const x = Math.round((ev.clientX - rect.left));
        const y = Math.round((ev.clientY - rect.top));
        if (this.guidelineToolMode) {
            ev.preventDefault();
            if (ev.button === 2) {
                this.removeNearestGuide(x, y);
            }
            else if (ev.button === 0) {
                if (this.guidelineAddMode === 'x') {
                    this.vGuides.push(x);
                }
                else if (this.guidelineAddMode === 'y') {
                    this.hGuides.push(y);
                }
                else {
                    // Both mode keeps Shift override for quick axis-specific placement.
                    if (ev.shiftKey) {
                        this.hGuides.push(y);
                    }
                    else {
                        this.vGuides.push(x);
                    }
                }
            }
            this.requestUpdate();
            return;
        }
        // In create mode, start drawing a new frame rect
        if (this.createMode) {
            this.dragStart = { x, y };
            this.isDragging = false;
            this.dragMode = 'create';
            this.createRectPreview = null;
            return;
        }
        if (!this.data || !this.data.frames) {
            return;
        }
        this.dragStart = { x, y };
        this.isDragging = false;
        if (this.transformMode) {
            const bbox = (0,_utils_sprite_canvas_geometry__WEBPACK_IMPORTED_MODULE_1__.computeSelectionBBox)((_a = this.data) === null || _a === void 0 ? void 0 : _a.frames, this.selectedNames);
            if (!bbox || !this.selectedNames.length) {
                return;
            }
            const rh = (0,_utils_sprite_canvas_geometry__WEBPACK_IMPORTED_MODULE_1__.rotateHandleForBBox)(bbox);
            if (Math.abs(x - rh.x) <= 10 && Math.abs(y - rh.y) <= 10) {
                this.dragMode = 'rotate';
                this.rotationCenter = { x: (bbox.left + bbox.right) / 2, y: (bbox.top + bbox.bottom) / 2 };
                this.rotateStartAngle = Math.atan2(y - this.rotationCenter.y, x - this.rotationCenter.x);
                this.initialFramesSnapshot = {};
                for (const n of this.selectedNames) {
                    this.initialFramesSnapshot[n] = { ...this.data.frames[n].frame };
                }
                return;
            }
            if (x >= bbox.left && x <= bbox.right && y >= bbox.top && y <= bbox.bottom) {
                const gh = (0,_utils_sprite_canvas_geometry__WEBPACK_IMPORTED_MODULE_1__.getGroupHandleAt)(x, y, bbox);
                if (gh) {
                    this.resizeHandle = gh;
                    this.dragMode = 'resize';
                    this.groupBoxInitial = { left: bbox.left, top: bbox.top, right: bbox.right, bottom: bbox.bottom };
                    this.initialFramesSnapshot = {};
                    for (const n of this.selectedNames) {
                        this.initialFramesSnapshot[n] = { ...this.data.frames[n].frame };
                    }
                }
                else {
                    this.dragMode = 'move';
                    this.initialFramesSnapshot = {};
                    for (const n of this.selectedNames) {
                        this.initialFramesSnapshot[n] = { ...this.data.frames[n].frame };
                    }
                }
            }
            return;
        }
        // If rectangle-select mode is enabled, force select-drag regardless of starting over a frame
        if (this.rectangleSelectEnabled) {
            this.dragMode = 'select';
            return;
        }
        // Check if over a frame or group for move/resize
        const names = Object.keys(this.data.frames || {});
        let overFrame = false;
        // group bbox
        const bbox = (0,_utils_sprite_canvas_geometry__WEBPACK_IMPORTED_MODULE_1__.computeSelectionBBox)((_b = this.data) === null || _b === void 0 ? void 0 : _b.frames, this.selectedNames);
        if (bbox && this.selectedNames.length > 1 && x >= bbox.left && x <= bbox.right && y >= bbox.top && y <= bbox.bottom) {
            overFrame = true;
            // check group handle
            const gh = (0,_utils_sprite_canvas_geometry__WEBPACK_IMPORTED_MODULE_1__.getGroupHandleAt)(x, y, bbox);
            if (gh) {
                this.resizeHandle = gh;
                this.dragMode = 'resize';
                this.groupBoxInitial = { left: bbox.left, top: bbox.top, right: bbox.right, bottom: bbox.bottom };
                this.initialFramesSnapshot = {};
                for (const n of this.selectedNames) {
                    this.initialFramesSnapshot[n] = { ...this.data.frames[n].frame };
                }
            }
            else {
                this.dragMode = 'move';
                this.initialFramesSnapshot = {};
                for (const n of this.selectedNames) {
                    this.initialFramesSnapshot[n] = { ...this.data.frames[n].frame };
                }
            }
        }
        else {
            for (const name of names) {
                const meta = this.data.frames[name];
                if (!meta || meta.hidden) {
                    continue;
                }
                const fr = meta.frame;
                if (x >= fr.x && x <= fr.x + fr.w && y >= fr.y && y <= fr.y + fr.h) {
                    // if the frame is locked, skip it
                    if (meta.locked) {
                        continue;
                    }
                    overFrame = true;
                    if (this.selectedNames.length === 1 && this.selectedNames[0] === name) {
                        // Check if over handle for resize
                        this.resizeHandle = (0,_utils_sprite_canvas_geometry__WEBPACK_IMPORTED_MODULE_1__.getResizeHandle)(x, y, fr);
                        this.dragMode = this.resizeHandle ? 'resize' : 'move';
                        if (this.dragMode === 'move' || this.dragMode === 'resize') {
                            this.initialFramesSnapshot = {};
                            this.initialFramesSnapshot[name] = { ...fr };
                        }
                    }
                    else {
                        this.dragMode = 'select';
                    }
                    break;
                }
            }
        }
        if (!overFrame && !ev.ctrlKey && !ev.shiftKey) {
            this.dragMode = 'select';
        }
    }
    onMouseUp(ev) {
        if (!this.dragStart) {
            return;
        }
        const rect = this.canvas.getBoundingClientRect();
        const x = Math.round((ev.clientX - rect.left));
        const y = Math.round((ev.clientY - rect.top));
        // Create mode: emit new frame on mouseup
        if (this.dragMode === 'create') {
            const cr = this.createRectPreview;
            this.createRectPreview = null;
            this.dragStart = null;
            this.isDragging = false;
            this.dragMode = 'select';
            if (cr && cr.w > 4 && cr.h > 4) {
                this.dispatchEvent(new CustomEvent('create-frame', { detail: { x: Math.round(cr.x), y: Math.round(cr.y), w: Math.round(cr.w), h: Math.round(cr.h) } }));
            }
            this.requestUpdate();
            return;
        }
        if (this.dragMode === 'select' && this.isDragging) {
            // Rectangle select
            const minX = Math.min(this.dragStart.x, x);
            const maxX = Math.max(this.dragStart.x, x);
            const minY = Math.min(this.dragStart.y, y);
            const maxY = Math.max(this.dragStart.y, y);
            const selected = [];
            for (const [name, f] of Object.entries(this.data.frames)) {
                const fr = f.frame;
                const meta = f;
                if (meta.hidden || meta.locked) {
                    continue;
                }
                if (fr.x < maxX && fr.x + fr.w > minX && fr.y < maxY && fr.y + fr.h > minY) {
                    selected.push(name);
                }
            }
            this.dispatchEvent(new CustomEvent('select-frame', { detail: { names: selected, ctrl: false, shift: false } }));
        }
        else if (!this.isDragging) {
            // Click select
            // In rectangle-select mode, single click should not perform a normal single selection.
            if (!this.rectangleSelectEnabled && !this.transformMode) {
                this.onClick(ev);
            }
        }
        this.dragStart = null;
        this.isDragging = false;
        // if frames changed during move/resize, dispatch apply-frame for each
        if (this.changedFrames.size) {
            for (const name of Array.from(this.changedFrames)) {
                const fr = this.data.frames[name].frame;
                this.dispatchEvent(new CustomEvent('apply-frame', { detail: { oldName: name, name, frame: { x: fr.x, y: fr.y, w: fr.w, h: fr.h } } }));
            }
            this.changedFrames.clear();
        }
        this.resizeHandle = null;
        this.dragMode = 'select';
        this.groupBoxInitial = null;
        this.rotationCenter = null;
        this.initialFramesSnapshot = {};
        this.requestUpdate();
    }
    removeNearestGuide(x, y) {
        let best = null;
        this.vGuides.forEach((gx, i) => {
            const d = Math.abs(gx - x);
            if (!best || d < best.d) {
                best = { axis: 'x', idx: i, d };
            }
        });
        this.hGuides.forEach((gy, i) => {
            const d = Math.abs(gy - y);
            if (!best || d < best.d) {
                best = { axis: 'y', idx: i, d };
            }
        });
        if (best && best.d <= 12) {
            if (best.axis === 'x') {
                this.vGuides.splice(best.idx, 1);
            }
            else {
                this.hGuides.splice(best.idx, 1);
            }
        }
    }
    updated() {
        if (this.clearGuidelinesNonce !== this.lastClearGuidelinesNonce) {
            this.vGuides = [];
            this.hGuides = [];
            this.lastClearGuidelinesNonce = this.clearGuidelinesNonce;
        }
        this.draw();
    }
}
SpriteCanvas.properties = {
    data: { type: Object },
    imageUri: { type: String },
    selectedName: { type: String },
    selectedNames: { type: Array },
    rectangleSelectEnabled: { type: Boolean },
    createMode: { type: Boolean },
    transformMode: { type: Boolean },
    showGrid: { type: Boolean },
    showGuideline: { type: Boolean },
    gridSize: { type: Number },
    backgroundColor: { type: String },
    guidelineToolMode: { type: Boolean },
    guidelineAddMode: { type: String },
    clearGuidelinesNonce: { type: Number }
};
SpriteCanvas.styles = (0,lit__WEBPACK_IMPORTED_MODULE_0__.css) `
    :host { display:block; flex:1; }
    .viewport {
      width:100%;
      height:100%;
      overflow:auto;
      background-color: var(--vscode-editor-background);
      /* subtle grid */
      background-image: linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px);
      background-size: 20px 20px, 20px 20px;
    }
    canvas { display:block; background: transparent; }
  `;
customElements.define('sprite-canvas', SpriteCanvas);


/***/ }),
/* 12 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   computeSelectionBBox: () => (/* binding */ computeSelectionBBox),
/* harmony export */   getGroupHandleAt: () => (/* binding */ getGroupHandleAt),
/* harmony export */   getResizeHandle: () => (/* binding */ getResizeHandle),
/* harmony export */   handlesForBBox: () => (/* binding */ handlesForBBox),
/* harmony export */   rotateHandleForBBox: () => (/* binding */ rotateHandleForBBox),
/* harmony export */   rotatePoint: () => (/* binding */ rotatePoint)
/* harmony export */ });
function computeSelectionBBox(frames, selectedNames) {
    var _a;
    if (!frames || !(selectedNames === null || selectedNames === void 0 ? void 0 : selectedNames.length)) {
        return null;
    }
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const name of selectedNames) {
        const fr = (_a = frames[name]) === null || _a === void 0 ? void 0 : _a.frame;
        if (!fr) {
            continue;
        }
        minX = Math.min(minX, fr.x);
        minY = Math.min(minY, fr.y);
        maxX = Math.max(maxX, fr.x + fr.w);
        maxY = Math.max(maxY, fr.y + fr.h);
    }
    if (!isFinite(minX)) {
        return null;
    }
    return { left: minX, top: minY, right: maxX, bottom: maxY };
}
function handlesForBBox(bbox) {
    const cx = (bbox.left + bbox.right) / 2;
    const cy = (bbox.top + bbox.bottom) / 2;
    return [
        { name: 'nw', x: bbox.left, y: bbox.top },
        { name: 'n', x: cx, y: bbox.top },
        { name: 'ne', x: bbox.right, y: bbox.top },
        { name: 'e', x: bbox.right, y: cy },
        { name: 'se', x: bbox.right, y: bbox.bottom },
        { name: 's', x: cx, y: bbox.bottom },
        { name: 'sw', x: bbox.left, y: bbox.bottom },
        { name: 'w', x: bbox.left, y: cy }
    ];
}
function getGroupHandleAt(x, y, bbox) {
    for (const h of handlesForBBox(bbox)) {
        if (Math.abs(x - h.x) < 8 && Math.abs(y - h.y) < 8) {
            return h.name;
        }
    }
    return null;
}
function rotateHandleForBBox(bbox) {
    const cx = (bbox.left + bbox.right) / 2;
    return { x: cx, y: bbox.top - 24 };
}
function rotatePoint(p, center, angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const dx = p.x - center.x;
    const dy = p.y - center.y;
    return {
        x: center.x + dx * cos - dy * sin,
        y: center.y + dx * sin + dy * cos
    };
}
function getResizeHandle(x, y, fr) {
    const handles = [
        { name: 'nw', x: fr.x, y: fr.y },
        { name: 'n', x: fr.x + fr.w / 2, y: fr.y },
        { name: 'ne', x: fr.x + fr.w, y: fr.y },
        { name: 'e', x: fr.x + fr.w, y: fr.y + fr.h / 2 },
        { name: 'se', x: fr.x + fr.w, y: fr.y + fr.h },
        { name: 's', x: fr.x + fr.w / 2, y: fr.y + fr.h },
        { name: 'sw', x: fr.x, y: fr.y + fr.h },
        { name: 'w', x: fr.x, y: fr.y + fr.h / 2 }
    ];
    for (const h of handles) {
        if (Math.abs(x - h.x) < 10 && Math.abs(y - h.y) < 10) {
            return h.name;
        }
    }
    return null;
}


/***/ }),
/* 13 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ImageEditor: () => (/* binding */ ImageEditor)
/* harmony export */ });
/* harmony import */ var lit__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2);

class ImageEditor extends lit__WEBPACK_IMPORTED_MODULE_0__.LitElement {
    constructor() {
        super(...arguments);
        this.open = false;
        this.img = null;
        this.rotation = 0;
        this.cropStart = null;
        this.cropRect = null;
        this.brightness = 0;
        this.contrast = 0;
    }
    connectedCallback() {
        super.connectedCallback();
        window.addEventListener('open-image-editor', (ev) => {
            this.src = ev.detail.uri;
            this.name = ev.detail.name;
            this.open = true;
            this.updateComplete.then(() => this._initCanvas());
        });
    }
    render() {
        if (!this.open) {
            return (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) ``;
        }
        return (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
      <div class="overlay">
        <div class="panel">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <div><strong>Image Editor</strong> ${this.name || ''}</div>
            <div>
              <button @click=${() => this._close()}>Close</button>
            </div>
          </div>
          <canvas id="editor-canvas"></canvas>
          <div class="controls">
            <button @click=${() => this._rotate(90)}>Rotate 90</button>
            <button @click=${() => this._resetTransform()}>Reset</button>
            <label>Brightness</label>
            <input type="range" min="-100" max="100" .value=${String(this.brightness)} @input=${(e) => { this.brightness = parseInt(e.target.value); this._applyFilters(); }}>
            <label>Contrast</label>
            <input type="range" min="-100" max="100" .value=${String(this.contrast)} @input=${(e) => { this.contrast = parseInt(e.target.value); this._applyFilters(); }}>
            <button @click=${() => this._startCrop()}>Crop</button>
            <button @click=${() => this._applyCrop()}>Apply Crop</button>
            <button @click=${() => this._save()}>Save</button>
          </div>
        </div>
      </div>
    `;
    }
    async _initCanvas() {
        this.canvas = this.shadowRoot.getElementById('editor-canvas');
        this.ctx = this.canvas.getContext('2d');
        if (!this.src) {
            return;
        }
        this.img = new Image();
        this.img.crossOrigin = 'anonymous';
        this.img.src = this.src;
        await new Promise(res => { this.img.onload = res; this.img.onerror = res; });
        if (!this.img) {
            return;
        }
        this.canvas.width = this.img.naturalWidth;
        this.canvas.height = this.img.naturalHeight;
        this._drawImage();
        // attach crop mouse handlers
        this.canvas.addEventListener('mousedown', this._onMouseDown.bind(this));
        this.canvas.addEventListener('mousemove', this._onMouseMove.bind(this));
        this.canvas.addEventListener('mouseup', this._onMouseUp.bind(this));
    }
    _drawImage() {
        if (!this.canvas || !this.ctx || !this.img) {
            return;
        }
        const c = this.canvas;
        const ctx = this.ctx;
        ctx.save();
        ctx.clearRect(0, 0, c.width, c.height);
        // apply rotation by drawing into temp canvas if needed
        ctx.drawImage(this.img, 0, 0);
        ctx.restore();
        this._applyFilters();
    }
    _applyFilters() {
        if (!this.canvas || !this.ctx) {
            return;
        }
        const ctx = this.ctx;
        const c = this.canvas;
        const imageData = ctx.getImageData(0, 0, c.width, c.height);
        const data = imageData.data;
        const br = this.brightness; // -100..100
        const co = this.contrast; // -100..100
        const contrastFactor = (259 * (co + 255)) / (255 * (259 - co));
        for (let i = 0; i < data.length; i += 4) {
            let r = data[i];
            let g = data[i + 1];
            let b = data[i + 2];
            // brightness
            r = r + br;
            g = g + br;
            b = b + br;
            // contrast
            r = contrastFactor * (r - 128) + 128;
            g = contrastFactor * (g - 128) + 128;
            b = contrastFactor * (b - 128) + 128;
            data[i] = Math.max(0, Math.min(255, r));
            data[i + 1] = Math.max(0, Math.min(255, g));
            data[i + 2] = Math.max(0, Math.min(255, b));
        }
        ctx.putImageData(imageData, 0, 0);
        // redraw crop rect if present
        if (this.cropRect) {
            ctx.strokeStyle = '#ff8800';
            ctx.lineWidth = 2;
            ctx.setLineDash([6, 4]);
            ctx.strokeRect(this.cropRect.x, this.cropRect.y, this.cropRect.w, this.cropRect.h);
            ctx.setLineDash([]);
        }
    }
    _rotate(deg) {
        // simple rotation: rotate canvas content
        if (!this.canvas || !this.img) {
            return;
        }
        this.rotation = (this.rotation + deg) % 360;
        // create temp canvas
        const tmp = document.createElement('canvas');
        const tw = this.img.naturalWidth;
        const th = this.img.naturalHeight;
        if (this.rotation % 180 !== 0) {
            tmp.width = th;
            tmp.height = tw;
        }
        else {
            tmp.width = tw;
            tmp.height = th;
        }
        const tctx = tmp.getContext('2d');
        tctx.save();
        // translate/rotate
        tctx.translate(tmp.width / 2, tmp.height / 2);
        tctx.rotate(this.rotation * Math.PI / 180);
        tctx.drawImage(this.img, -tw / 2, -th / 2);
        tctx.restore();
        // replace img data
        const dataUrl = tmp.toDataURL('image/png');
        this.img = new Image();
        this.img.src = dataUrl;
        this.img.onload = () => {
            this.canvas.width = this.img.naturalWidth;
            this.canvas.height = this.img.naturalHeight;
            this._drawImage();
        };
    }
    _resetTransform() {
        this.rotation = 0;
        this.brightness = 0;
        this.contrast = 0;
        this.cropRect = null;
        this._drawImage();
    }
    _startCrop() {
        this.cropRect = null;
    }
    _onMouseDown(ev) {
        if (!this.canvas) {
            return;
        }
        const rect = this.canvas.getBoundingClientRect();
        this.cropStart = { x: Math.round(ev.clientX - rect.left), y: Math.round(ev.clientY - rect.top) };
        this.cropRect = null;
    }
    _onMouseMove(ev) {
        if (!this.canvas || !this.cropStart) {
            return;
        }
        const rect = this.canvas.getBoundingClientRect();
        const x = Math.round(ev.clientX - rect.left);
        const y = Math.round(ev.clientY - rect.top);
        const sx = Math.min(this.cropStart.x, x);
        const sy = Math.min(this.cropStart.y, y);
        const w = Math.abs(x - this.cropStart.x);
        const h = Math.abs(y - this.cropStart.y);
        this.cropRect = { x: sx, y: sy, w, h };
        this._drawImage();
    }
    _onMouseUp() { this.cropStart = null; }
    _applyCrop() {
        if (!this.cropRect || !this.canvas || !this.ctx) {
            return;
        }
        const tmp = document.createElement('canvas');
        tmp.width = this.cropRect.w;
        tmp.height = this.cropRect.h;
        const tctx = tmp.getContext('2d');
        tctx.drawImage(this.canvas, this.cropRect.x, this.cropRect.y, this.cropRect.w, this.cropRect.h, 0, 0, this.cropRect.w, this.cropRect.h);
        const dataUrl = tmp.toDataURL('image/png');
        this.img = new Image();
        this.img.src = dataUrl;
        this.img.onload = () => { this.canvas.width = this.img.naturalWidth; this.canvas.height = this.img.naturalHeight; this._drawImage(); };
        this.cropRect = null;
    }
    _save() {
        if (!this.canvas) {
            return;
        }
        const dataUrl = this.canvas.toDataURL('image/png');
        window.acquireVsCodeApi().postMessage({ type: 'saveEditedImage', dataUrl, name: this.name });
    }
    _close() { this.open = false; }
}
ImageEditor.properties = {
    open: { type: Boolean },
    src: { type: String },
    name: { type: String }
};
ImageEditor.styles = (0,lit__WEBPACK_IMPORTED_MODULE_0__.css) `
    :host { position:relative; display:block; }
    .overlay { position:fixed; left:0;top:0;right:0;bottom:0; display:flex; align-items:center; justify-content:center; background:rgba(0,0,0,0.6); z-index:10000; }
    .panel { background:var(--vscode-editor-background); padding:12px; border-radius:6px; box-shadow:0 6px 24px rgba(0,0,0,0.6); min-width:600px; max-width:90%; max-height:90%; overflow:auto; }
    canvas { border:1px solid var(--vscode-editorWidget-border); display:block; margin-bottom:8px; }
    .controls { display:flex; gap:8px; align-items:center; margin-bottom:8px; }
  `;
customElements.define('image-editor', ImageEditor);


/***/ }),
/* 14 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ExportDialog: () => (/* binding */ ExportDialog)
/* harmony export */ });
/* harmony import */ var lit__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2);
/* harmony import */ var _dialog_styles__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(15);
// @ts-ignore


class ExportDialog extends lit__WEBPACK_IMPORTED_MODULE_0__.LitElement {
    constructor() {
        super(...arguments);
        this.open = false;
        this.format = 'json';
        this._format = 'json';
        this._keyHandler = (e) => { if (e.key === 'Escape' && this.open)
            this._close(); };
    }
    updated(changed) {
        if ((changed.has('open') && this.open) || changed.has('format')) {
            if (this.format) {
                this._format = this.format;
            }
        }
    }
    connectedCallback() { super.connectedCallback(); window.addEventListener('keydown', this._keyHandler); }
    disconnectedCallback() { super.disconnectedCallback(); window.removeEventListener('keydown', this._keyHandler); }
    render() {
        if (!this.open)
            return lit__WEBPACK_IMPORTED_MODULE_0__.nothing;
        return (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
      <div class="dialog-overlay" @click=${() => this._close()}>
        <div class="dialog" @click=${(e) => e.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Export Frames</span>
            <button class="dialog-close" @click=${() => this._close()}>&times;</button>
          </div>
          <div class="dialog-content">
            <div style="margin-bottom:12px;">
              <label style="display:block;margin-bottom:6px;">Format</label>
              <select .value=${this._format} @change=${(e) => { this._format = e.target.value; }}>
                <option value="json">JSON (Pixi/Phaser)</option>
                <option value="plist">Plist (Cocos2d)</option>
                <option value="libgdx">LibGDX Atlas</option>
                <option value="custom">Custom</option>
              </select>
            </div>
          </div>
          <div class="dialog-footer">
            <button @click=${() => this._close()}>Cancel</button>
            <button @click=${() => this._save()}>Save</button>
          </div>
        </div>
      </div>`;
    }
    _close() { this.dispatchEvent(new CustomEvent('dialog-close')); }
    _save() {
        this.dispatchEvent(new CustomEvent('export-save', { detail: this._format }));
        this._close();
    }
}
ExportDialog.properties = {
    open: { type: Boolean },
    format: { type: String },
    _format: { attribute: false },
};
ExportDialog.styles = _dialog_styles__WEBPACK_IMPORTED_MODULE_1__.dialogStyles;
customElements.define('export-dialog', ExportDialog);


/***/ }),
/* 15 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   dialogStyles: () => (/* binding */ dialogStyles)
/* harmony export */ });
/* harmony import */ var lit__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2);
// @ts-ignore

const dialogStyles = (0,lit__WEBPACK_IMPORTED_MODULE_0__.css) `
  :host { display: contents; }
  .dialog-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
  }
  .dialog {
    background: var(--vscode-editor-background);
    border: 1px solid var(--vscode-editorWidget-border);
    border-radius: 8px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.4);
    min-width: 320px;
    max-width: 90vw;
    max-height: 90vh;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .dialog-header {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 16px;
    border-bottom: 1px solid var(--vscode-editorWidget-border);
    background: color-mix(in srgb, var(--vscode-sideBar-background, var(--vscode-editor-background)) 92%, black 8%);
  }
  .dialog-title { font-size: 13px; font-weight: 700; }
  .dialog-close {
    width: 26px; height: 26px;
    border: 1px solid transparent; border-radius: 6px;
    background: transparent; color: var(--vscode-foreground);
    cursor: pointer; font-size: 20px; line-height: 24px; padding: 0;
    display: inline-flex; align-items: center; justify-content: center;
  }
  .dialog-close:hover {
    background: rgba(127,127,127,0.14);
    border-color: var(--vscode-editorWidget-border);
  }
  .dialog-content {
    flex: 1 1 auto; min-height: 0; overflow: auto; padding: 16px;
  }
  .dialog-footer {
    flex: 0 0 auto; display: flex; gap: 8px; justify-content: flex-end;
    padding: 12px 16px; border-top: 1px solid var(--vscode-editorWidget-border);
    background: color-mix(in srgb, var(--vscode-sideBar-background, var(--vscode-editor-background)) 90%, white 10%);
  }
  .tab-bar {
    display: flex;
    gap: 0;
    flex-wrap: wrap;
    margin-bottom: 14px;
    border-bottom: 1px solid var(--vscode-editorWidget-border);
  }
  .tab-btn {
    position: relative;
    padding: 6px 14px;
    background: transparent;
    border: none;
    border-bottom: 2px solid transparent;
    margin-bottom: -1px;
    color: var(--vscode-foreground);
    opacity: 0.65;
    font-size: 12px;
    cursor: pointer;
    border-radius: 4px 4px 0 0;
    transition: opacity 0.15s, background 0.15s;
    white-space: nowrap;
  }
  .tab-btn:hover {
    opacity: 1;
    background: rgba(127,127,127,0.10);
  }
  .tab-btn.active {
    opacity: 1;
    font-weight: 600;
    border-bottom-color: var(--vscode-focusBorder, var(--vscode-button-background, #007acc));
    color: var(--vscode-foreground);
  }
`;


/***/ }),
/* 16 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ScaleDialog: () => (/* binding */ ScaleDialog)
/* harmony export */ });
/* harmony import */ var lit__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2);
/* harmony import */ var _dialog_styles__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(15);
// @ts-ignore


class ScaleDialog extends lit__WEBPACK_IMPORTED_MODULE_0__.LitElement {
    constructor() {
        super(...arguments);
        this.open = false;
        this.metaW = 0;
        this.metaH = 0;
        this.pngW = 0;
        this.pngH = 0;
        this._targetW = 0;
        this._targetH = 0;
        this._keyHandler = (e) => { if (e.key === 'Escape' && this.open)
            this._close(); };
    }
    connectedCallback() { super.connectedCallback(); window.addEventListener('keydown', this._keyHandler); }
    disconnectedCallback() { super.disconnectedCallback(); window.removeEventListener('keydown', this._keyHandler); }
    updated(changed) {
        if (changed.has('open') && this.open) {
            this._targetW = this.pngW || this.metaW;
            this._targetH = this.pngH || this.metaH;
        }
    }
    render() {
        if (!this.open)
            return lit__WEBPACK_IMPORTED_MODULE_0__.nothing;
        return (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
      <div class="dialog-overlay" @click=${() => this._close()}>
        <div class="dialog" @click=${(e) => e.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Scale to PNG Size</span>
            <button class="dialog-close" @click=${() => this._close()}>&times;</button>
          </div>
          <form @submit=${(e) => { e.preventDefault(); this._apply(); }}>
            <div class="dialog-content">
              <div style="margin-bottom:8px;">Atlas(meta): ${this.metaW}×${this.metaH} — PNG: ${this.pngW || '?'}×${this.pngH || '?'}</div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:center;">
                <label>New width:</label>
                <input type="number" .value=${String(this._targetW)} @input=${(e) => { this._targetW = parseInt(e.target.value) || 0; }}>
                <label>New height:</label>
                <input type="number" .value=${String(this._targetH)} @input=${(e) => { this._targetH = parseInt(e.target.value) || 0; }}>
              </div>
            </div>
            <div class="dialog-footer">
              <button type="button" @click=${() => this._close()}>Cancel</button>
              <button type="submit">Scale</button>
            </div>
          </form>
        </div>
      </div>`;
    }
    _close() { this.dispatchEvent(new CustomEvent('dialog-close')); }
    _apply() {
        if (!this._targetW || !this._targetH) {
            alert('Please enter valid width and height values.');
            return;
        }
        this.dispatchEvent(new CustomEvent('scale-apply', { detail: { newWidth: this._targetW, newHeight: this._targetH } }));
        this._close();
    }
}
ScaleDialog.properties = {
    open: { type: Boolean },
    metaW: { type: Number },
    metaH: { type: Number },
    pngW: { type: Number },
    pngH: { type: Number },
    _targetW: { attribute: false },
    _targetH: { attribute: false },
};
ScaleDialog.styles = _dialog_styles__WEBPACK_IMPORTED_MODULE_1__.dialogStyles;
customElements.define('scale-dialog', ScaleDialog);


/***/ }),
/* 17 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HelpDialog: () => (/* binding */ HelpDialog)
/* harmony export */ });
/* harmony import */ var lit__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2);
/* harmony import */ var _dialog_styles__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(15);
// @ts-ignore


class HelpDialog extends lit__WEBPACK_IMPORTED_MODULE_0__.LitElement {
    constructor() {
        super(...arguments);
        this.open = false;
        this._keyHandler = (e) => { if (e.key === 'Escape' && this.open)
            this._close(); };
    }
    connectedCallback() { super.connectedCallback(); window.addEventListener('keydown', this._keyHandler); }
    disconnectedCallback() { super.disconnectedCallback(); window.removeEventListener('keydown', this._keyHandler); }
    render() {
        if (!this.open)
            return lit__WEBPACK_IMPORTED_MODULE_0__.nothing;
        return (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
      <div class="dialog-overlay" @click=${() => this._close()}>
        <div class="dialog" @click=${(e) => e.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Sprite Editor — Help</span>
            <button class="dialog-close" @click=${() => this._close()}>&times;</button>
          </div>
          <div class="dialog-content">
            <div style="margin-bottom:8px;">Author: Sgg Studio</div>
            <div style="margin-bottom:8px;">Quick tips:</div>
            <ul style="margin-top:0;margin-bottom:12px;padding-left:20px;">
              <li>Use the toolbar to add/duplicate/delete frames and to export or unpack images.</li>
              <li>Use rectangle-select mode (▭) for multi-selection.</li>
              <li>Use the Image Tools panel to convert or smart-resize the source PNG.</li>
            </ul>
          </div>
          <div class="dialog-footer">
            <button @click=${() => this._close()}>Close</button>
          </div>
        </div>
      </div>`;
    }
    _close() { this.dispatchEvent(new CustomEvent('dialog-close')); }
}
HelpDialog.properties = { open: { type: Boolean } };
HelpDialog.styles = _dialog_styles__WEBPACK_IMPORTED_MODULE_1__.dialogStyles;
customElements.define('help-dialog', HelpDialog);


/***/ }),
/* 18 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UnpackDialog: () => (/* binding */ UnpackDialog)
/* harmony export */ });
/* harmony import */ var lit__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2);
/* harmony import */ var _dialog_styles__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(15);
// @ts-ignore


class UnpackDialog extends lit__WEBPACK_IMPORTED_MODULE_0__.LitElement {
    constructor() {
        super(...arguments);
        this.open = false;
        this.folderUri = '';
        this._pattern = '{name}.png';
        this._keyHandler = (e) => { if (e.key === 'Escape' && this.open)
            this._close(); };
    }
    connectedCallback() { super.connectedCallback(); window.addEventListener('keydown', this._keyHandler); }
    disconnectedCallback() { super.disconnectedCallback(); window.removeEventListener('keydown', this._keyHandler); }
    render() {
        if (!this.open)
            return lit__WEBPACK_IMPORTED_MODULE_0__.nothing;
        return (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
      <div class="dialog-overlay" @click=${() => this._close()}>
        <div class="dialog" @click=${(e) => e.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Unpack Frames to PNG</span>
            <button class="dialog-close" @click=${() => this._close()}>&times;</button>
          </div>
          <div class="dialog-content">
            <div style="margin-bottom:8px;">
              <label style="display:block;margin-bottom:6px;">Target folder</label>
              <div style="display:flex;gap:8px;align-items:center;">
                <input style="flex:1;" .value=${this.folderUri} readonly>
                <button @click=${() => this.dispatchEvent(new CustomEvent('pick-folder'))}>Choose...</button>
              </div>
            </div>
            <div style="margin-bottom:8px;">
              <label style="display:block;margin-bottom:6px;">Filename pattern</label>
              <input style="width:100%;box-sizing:border-box;" .value=${this._pattern} @input=${(e) => { this._pattern = e.target.value; }}>
              <div style="font-size:12px;color:var(--vscode-descriptionForeground);margin-top:6px;">Use {name} for frame name</div>
            </div>
          </div>
          <div class="dialog-footer">
            <button @click=${() => this._close()}>Cancel</button>
            <button @click=${() => this._confirm()}>Unpack</button>
          </div>
        </div>
      </div>`;
    }
    _close() { this.dispatchEvent(new CustomEvent('dialog-close')); }
    _confirm() {
        this.dispatchEvent(new CustomEvent('unpack-confirm', { detail: { folderUri: this.folderUri, pattern: this._pattern } }));
        this._close();
    }
}
UnpackDialog.properties = {
    open: { type: Boolean },
    folderUri: { type: String },
    _pattern: { attribute: false },
};
UnpackDialog.styles = _dialog_styles__WEBPACK_IMPORTED_MODULE_1__.dialogStyles;
customElements.define('unpack-dialog', UnpackDialog);


/***/ }),
/* 19 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SplitDialog: () => (/* binding */ SplitDialog)
/* harmony export */ });
/* harmony import */ var lit__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2);
/* harmony import */ var _dialog_styles__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(15);
// @ts-ignore


class SplitDialog extends lit__WEBPACK_IMPORTED_MODULE_0__.LitElement {
    constructor() {
        super(...arguments);
        this.open = false;
        this._pattern = 'frame_<index>';
        this._mode = 'cell';
        this._cellW = 64;
        this._cellH = 64;
        this._rows = 4;
        this._cols = 4;
        this._count = 0;
        this._startIndex = 0;
        this._keyHandler = (e) => { if (e.key === 'Escape' && this.open)
            this._close(); };
    }
    connectedCallback() { super.connectedCallback(); window.addEventListener('keydown', this._keyHandler); }
    disconnectedCallback() { super.disconnectedCallback(); window.removeEventListener('keydown', this._keyHandler); }
    render() {
        if (!this.open)
            return lit__WEBPACK_IMPORTED_MODULE_0__.nothing;
        return (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
      <div class="dialog-overlay" @click=${() => this._close()}>
        <div class="dialog" @click=${(e) => e.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Split / Grid</span>
            <button class="dialog-close" @click=${() => this._close()}>&times;</button>
          </div>
          <div class="dialog-content">
            <div style="display:grid;grid-template-columns:120px 1fr;gap:8px;align-items:center;">
              <label>Name pattern</label>
              <input .value=${this._pattern} @input=${(e) => { this._pattern = e.target.value; }}>
              <label>Mode</label>
              <select .value=${this._mode} @change=${(e) => { this._mode = e.target.value; this.requestUpdate(); }}>
                <option value="cell">Cell size</option>
                <option value="grid">Rows / Cols</option>
              </select>
              ${this._mode === 'cell' ? (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
                <label>Cell width</label><input type="number" min="1" .value=${String(this._cellW)} @input=${(e) => { this._cellW = parseInt(e.target.value || '0') || 1; }}>
                <label>Cell height</label><input type="number" min="1" .value=${String(this._cellH)} @input=${(e) => { this._cellH = parseInt(e.target.value || '0') || 1; }}>
              ` : (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
                <label>Rows</label><input type="number" min="1" .value=${String(this._rows)} @input=${(e) => { this._rows = parseInt(e.target.value || '0') || 1; }}>
                <label>Cols</label><input type="number" min="1" .value=${String(this._cols)} @input=${(e) => { this._cols = parseInt(e.target.value || '0') || 1; }}>
              `}
              <label>Count (0=all)</label>
              <input type="number" min="0" .value=${String(this._count)} @input=${(e) => { this._count = parseInt(e.target.value || '0') || 0; }}>
              <label>Start index</label>
              <input type="number" min="0" .value=${String(this._startIndex)} @input=${(e) => { this._startIndex = parseInt(e.target.value || '0') || 0; }}>
            </div>
            <div style="font-size:12px;color:var(--vscode-descriptionForeground);margin-top:8px;">Pattern tokens: &lt;index&gt;, &lt;row&gt;, &lt;col&gt;, &lt;auto_inc&gt;</div>
          </div>
          <div class="dialog-footer">
            <button @click=${() => this._close()}>Cancel</button>
            <button @click=${() => this._apply()}>Split</button>
          </div>
        </div>
      </div>`;
    }
    _close() { this.dispatchEvent(new CustomEvent('dialog-close')); }
    _apply() {
        this.dispatchEvent(new CustomEvent('split-apply', {
            detail: {
                pattern: this._pattern,
                mode: this._mode,
                cellW: this._cellW,
                cellH: this._cellH,
                rows: this._rows,
                cols: this._cols,
                count: this._count,
                startIndex: this._startIndex,
            }
        }));
        this._close();
    }
}
SplitDialog.properties = {
    open: { type: Boolean },
    _pattern: { attribute: false },
    _mode: { attribute: false },
    _cellW: { attribute: false },
    _cellH: { attribute: false },
    _rows: { attribute: false },
    _cols: { attribute: false },
    _count: { attribute: false },
    _startIndex: { attribute: false },
};
SplitDialog.styles = _dialog_styles__WEBPACK_IMPORTED_MODULE_1__.dialogStyles;
customElements.define('split-dialog', SplitDialog);


/***/ }),
/* 20 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SettingsDialog: () => (/* binding */ SettingsDialog)
/* harmony export */ });
/* harmony import */ var lit__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2);
/* harmony import */ var _dialog_styles__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(15);
// @ts-ignore


class SettingsDialog extends lit__WEBPACK_IMPORTED_MODULE_0__.LitElement {
    constructor() {
        super(...arguments);
        this.open = false;
        this.exportFormat = 'json';
        this.showGuideline = true;
        this.showGrid = true;
        this.gridSize = 20;
        this.backgroundColor = '#1e1e1e';
        this.undoMaxSteps = 50;
        this._tab = 'storage';
        /** Internal — not pushed back as attribute to avoid cursor-reset on the input */
        this._path = '';
        this._keyHandler = (e) => {
            if (e.key === 'Escape' && this.open) {
                this._close();
            }
        };
    }
    updated(changed) {
        var _a;
        // Sync internal path input from prop only on open, to avoid cursor-reset while typing
        if (changed.has('open') && this.open) {
            const pathProp = (_a = this.settingsPath) !== null && _a !== void 0 ? _a : '';
            this._path = pathProp;
        }
    }
    connectedCallback() { super.connectedCallback(); window.addEventListener('keydown', this._keyHandler); }
    disconnectedCallback() { super.disconnectedCallback(); window.removeEventListener('keydown', this._keyHandler); }
    _emit(key, value) {
        this.dispatchEvent(new CustomEvent('settings-change', { detail: { key, value } }));
    }
    render() {
        if (!this.open) {
            return lit__WEBPACK_IMPORTED_MODULE_0__.nothing;
        }
        return (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
      <div class="dialog-overlay" @click=${() => this._close()}>
        <div class="dialog" @click=${(e) => e.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Settings</span>
            <button class="dialog-close" @click=${() => this._close()}>&times;</button>
          </div>
          <div class="dialog-content">
            <div class="tab-bar">
              <button class="tab-btn ${this._tab === 'storage' ? 'active' : ''}" @click=${() => { this._tab = 'storage'; this.requestUpdate(); }}>Settings Storage</button>
              <button class="tab-btn ${this._tab === 'grid' ? 'active' : ''}" @click=${() => { this._tab = 'grid'; this.requestUpdate(); }}>Grid &amp; Guide</button>
              <button class="tab-btn ${this._tab === 'undo' ? 'active' : ''}" @click=${() => { this._tab = 'undo'; this.requestUpdate(); }}>Undo/Redo</button>
              <button class="tab-btn ${this._tab === 'export' ? 'active' : ''}" @click=${() => { this._tab = 'export'; this.requestUpdate(); }}>Export Format</button>
            </div>

            ${this._tab === 'storage' ? (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
              <div style="display:grid;grid-template-columns:160px 1fr;gap:8px;align-items:center;">
                <label>Settings file</label>
                <input .value=${this._path} @input=${(e) => { this._path = e.target.value; }} placeholder="SpriteEditor.Settings.json">
              </div>
              <div style="display:flex;gap:8px;justify-content:flex-start;margin-top:12px;">
                <button @click=${() => this.dispatchEvent(new CustomEvent('load-defaults'))}>Load defaults</button>
                <button @click=${() => this.dispatchEvent(new CustomEvent('save-defaults'))}>Save defaults</button>
                <button @click=${() => this.dispatchEvent(new CustomEvent('load-file', { detail: this._path }))}>Load file...</button>
                <button @click=${() => this.dispatchEvent(new CustomEvent('save-file', { detail: this._path }))}>Save file...</button>
              </div>
            ` : lit__WEBPACK_IMPORTED_MODULE_0__.nothing}

            ${this._tab === 'grid' ? (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
              <div style="display:grid;grid-template-columns:160px 1fr;gap:8px;align-items:center;">
                <label>Show guideline</label>
                <div style="display:flex;align-items:center;gap:8px;">
                  <input type="checkbox" .checked=${this.showGuideline} @change=${(e) => this._emit('showGuideline', !!e.target.checked)}>
                  <button @click=${() => this.dispatchEvent(new CustomEvent('clear-guidelines'))}>Clear all guidelines</button>
                </div>

                <label>Show grid</label>
                <div style="display:flex;align-items:center;gap:8px;">
                  <input type="checkbox" .checked=${this.showGrid} @change=${(e) => this._emit('showGrid', !!e.target.checked)}>
                  <label style="min-width:unset;">Size</label>
                  <input type="number" min="4" max="256" style="width:80px;" .value=${String(this.gridSize)}
                    @input=${(e) => this._emit('gridSize', Math.max(4, Math.min(256, parseInt(e.target.value || '20') || 20)))}>
                </div>

                <label>Background color</label>
                <div style="display:flex;align-items:center;gap:8px;">
                  <input type="color" .value=${this.backgroundColor} @input=${(e) => this._emit('backgroundColor', e.target.value)}>
                  <input .value=${this.backgroundColor} @input=${(e) => {
            if (e.target.value) {
                this._emit('backgroundColor', e.target.value);
            }
        }}>
                </div>
              </div>
            ` : lit__WEBPACK_IMPORTED_MODULE_0__.nothing}

            ${this._tab === 'undo' ? (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
              <div style="display:grid;grid-template-columns:160px 1fr;gap:8px;align-items:center;">
                <label>Undo max steps</label>
                <input type="number" min="5" max="500" .value=${String(this.undoMaxSteps)}
                  @input=${(e) => this._emit('undoMaxSteps', Math.max(5, Math.min(500, parseInt(e.target.value || '50') || 50)))}>
              </div>
            ` : lit__WEBPACK_IMPORTED_MODULE_0__.nothing}

            ${this._tab === 'export' ? (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
              <div style="display:grid;grid-template-columns:160px 1fr;gap:8px;align-items:center;">
                <label>Default export format</label>
                <select .value=${this.exportFormat} @change=${(e) => this._emit('exportFormat', e.target.value)}>
                  <option value="json">JSON (Pixi/Phaser)</option>
                  <option value="plist">Plist (Cocos2d)</option>
                  <option value="libgdx">LibGDX Atlas</option>
                  <option value="custom">Custom</option>
                </select>
              </div>
            ` : lit__WEBPACK_IMPORTED_MODULE_0__.nothing}
          </div>
          <div class="dialog-footer">
            <button @click=${() => this._close()}>Close</button>
          </div>
        </div>
      </div>`;
    }
    _close() { this.dispatchEvent(new CustomEvent('dialog-close')); }
}
SettingsDialog.properties = {
    open: { type: Boolean },
    exportFormat: { type: String },
    showGuideline: { type: Boolean },
    showGrid: { type: Boolean },
    gridSize: { type: Number },
    backgroundColor: { type: String },
    undoMaxSteps: { type: Number },
    _tab: { attribute: false },
    _path: { attribute: false },
};
SettingsDialog.styles = _dialog_styles__WEBPACK_IMPORTED_MODULE_1__.dialogStyles;
customElements.define('settings-dialog', SettingsDialog);


/***/ }),
/* 21 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ConvertDialog: () => (/* binding */ ConvertDialog)
/* harmony export */ });
/* harmony import */ var lit__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2);
/* harmony import */ var _dialog_styles__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(15);
// @ts-ignore


class ConvertDialog extends lit__WEBPACK_IMPORTED_MODULE_0__.LitElement {
    constructor() {
        super(...arguments);
        this.open = false;
        this._format = 'png';
        this._keyHandler = (e) => { if (e.key === 'Escape' && this.open)
            this._close(); };
    }
    connectedCallback() { super.connectedCallback(); window.addEventListener('keydown', this._keyHandler); }
    disconnectedCallback() { super.disconnectedCallback(); window.removeEventListener('keydown', this._keyHandler); }
    render() {
        if (!this.open)
            return lit__WEBPACK_IMPORTED_MODULE_0__.nothing;
        return (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
      <div class="dialog-overlay" @click=${() => this._close()}>
        <div class="dialog" @click=${(e) => e.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Convert Format</span>
            <button class="dialog-close" @click=${() => this._close()}>&times;</button>
          </div>
          <div class="dialog-content">
            <div style="display:grid;grid-template-columns:1fr;gap:8px;">
              <label><input type="radio" name="convertFmt" value="png" .checked=${this._format === 'png'} @change=${() => { this._format = 'png'; }}> PNG</label>
              <label><input type="radio" name="convertFmt" value="jpg" .checked=${this._format === 'jpg'} @change=${() => { this._format = 'jpg'; }}> JPG</label>
              <label><input type="radio" name="convertFmt" value="webp" .checked=${this._format === 'webp'} @change=${() => { this._format = 'webp'; }}> WebP</label>
            </div>
          </div>
          <div class="dialog-footer">
            <button @click=${() => this._close()}>Cancel</button>
            <button @click=${() => this._apply()}>Convert...</button>
          </div>
        </div>
      </div>`;
    }
    _close() { this.dispatchEvent(new CustomEvent('dialog-close')); }
    _apply() {
        this.dispatchEvent(new CustomEvent('convert-apply', { detail: this._format }));
        this._close();
    }
}
ConvertDialog.properties = {
    open: { type: Boolean },
    _format: { attribute: false },
};
ConvertDialog.styles = _dialog_styles__WEBPACK_IMPORTED_MODULE_1__.dialogStyles;
customElements.define('convert-dialog', ConvertDialog);


/***/ }),
/* 22 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ResizeDialog: () => (/* binding */ ResizeDialog)
/* harmony export */ });
/* harmony import */ var lit__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2);
/* harmony import */ var _dialog_styles__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(15);
// @ts-ignore


class ResizeDialog extends lit__WEBPACK_IMPORTED_MODULE_0__.LitElement {
    constructor() {
        super(...arguments);
        this.open = false;
        this._mode = '50';
        this._customSpec = '';
        this._keyHandler = (e) => { if (e.key === 'Escape' && this.open)
            this._close(); };
    }
    connectedCallback() { super.connectedCallback(); window.addEventListener('keydown', this._keyHandler); }
    disconnectedCallback() { super.disconnectedCallback(); window.removeEventListener('keydown', this._keyHandler); }
    render() {
        if (!this.open)
            return lit__WEBPACK_IMPORTED_MODULE_0__.nothing;
        return (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
      <div class="dialog-overlay" @click=${() => this._close()}>
        <div class="dialog" @click=${(e) => e.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Smart Resize</span>
            <button class="dialog-close" @click=${() => this._close()}>&times;</button>
          </div>
          <div class="dialog-content">
            <div style="display:grid;grid-template-columns:1fr;gap:8px;">
              <label><input type="radio" name="resizeMode" value="25" .checked=${this._mode === '25'} @change=${() => { this._mode = '25'; }}> 25%</label>
              <label><input type="radio" name="resizeMode" value="50" .checked=${this._mode === '50'} @change=${() => { this._mode = '50'; }}> 50%</label>
              <label><input type="radio" name="resizeMode" value="75" .checked=${this._mode === '75'} @change=${() => { this._mode = '75'; }}> 75%</label>
              <label><input type="radio" name="resizeMode" value="custom" .checked=${this._mode === 'custom'} @change=${() => { this._mode = 'custom'; this.requestUpdate(); }}> Custom</label>
              ${this._mode === 'custom' ? (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
                <input .value=${this._customSpec} placeholder="800x600 or max:1024" @input=${(e) => { this._customSpec = e.target.value; }}>
              ` : lit__WEBPACK_IMPORTED_MODULE_0__.nothing}
            </div>
          </div>
          <div class="dialog-footer">
            <button @click=${() => this._close()}>Cancel</button>
            <button @click=${() => this._apply()}>Resize...</button>
          </div>
        </div>
      </div>`;
    }
    _close() { this.dispatchEvent(new CustomEvent('dialog-close')); }
    _apply() {
        this.dispatchEvent(new CustomEvent('resize-apply', { detail: { mode: this._mode, customSpec: this._customSpec } }));
        this._close();
    }
}
ResizeDialog.properties = {
    open: { type: Boolean },
    _mode: { attribute: false },
    _customSpec: { attribute: false },
};
ResizeDialog.styles = _dialog_styles__WEBPACK_IMPORTED_MODULE_1__.dialogStyles;
customElements.define('resize-dialog', ResizeDialog);


/***/ }),
/* 23 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EditDialog: () => (/* binding */ EditDialog)
/* harmony export */ });
/* harmony import */ var lit__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2);
/* harmony import */ var _dialog_styles__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(15);
// @ts-ignore


class EditDialog extends lit__WEBPACK_IMPORTED_MODULE_0__.LitElement {
    constructor() {
        super(...arguments);
        this.open = false;
        this._keyHandler = (e) => { if (e.key === 'Escape' && this.open)
            this._close(); };
    }
    connectedCallback() { super.connectedCallback(); window.addEventListener('keydown', this._keyHandler); }
    disconnectedCallback() { super.disconnectedCallback(); window.removeEventListener('keydown', this._keyHandler); }
    render() {
        if (!this.open)
            return lit__WEBPACK_IMPORTED_MODULE_0__.nothing;
        return (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
      <div class="dialog-overlay" @click=${() => this._close()}>
        <div class="dialog" @click=${(e) => e.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Image Edit</span>
            <button class="dialog-close" @click=${() => this._close()}>&times;</button>
          </div>
          <div class="dialog-content">
            <div style="display:grid;grid-template-columns:1fr;gap:8px;">
              <button @click=${() => { this.dispatchEvent(new CustomEvent('open-image-editor')); this._close(); }}>Open Image Editor</button>
              <button @click=${() => { this.dispatchEvent(new CustomEvent('open-convert-dialog')); this._close(); }}>Convert Image...</button>
              <button @click=${() => { this.dispatchEvent(new CustomEvent('open-resize-dialog')); this._close(); }}>Smart Resize...</button>
              <button @click=${() => { this.dispatchEvent(new CustomEvent('open-chroma-key')); this._close(); }}>Chroma Key...</button>
            </div>
          </div>
          <div class="dialog-footer">
            <button @click=${() => this._close()}>Close</button>
          </div>
        </div>
      </div>`;
    }
    _close() { this.dispatchEvent(new CustomEvent('dialog-close')); }
}
EditDialog.properties = { open: { type: Boolean } };
EditDialog.styles = _dialog_styles__WEBPACK_IMPORTED_MODULE_1__.dialogStyles;
customElements.define('edit-dialog', EditDialog);


/***/ }),
/* 24 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ChromaKeyDialog: () => (/* binding */ ChromaKeyDialog)
/* harmony export */ });
/* harmony import */ var lit__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2);
/* harmony import */ var _dialog_styles__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(15);
// @ts-ignore


class ChromaKeyDialog extends lit__WEBPACK_IMPORTED_MODULE_0__.LitElement {
    constructor() {
        super(...arguments);
        this.open = false;
        this.imageUri = '';
        this.imageName = '';
        this._color = '#00ff00';
        this._threshold = 15;
        this._feather = 10;
        this._despill = 50;
        this._border = 0;
        this._keyHandler = (e) => { if (e.key === 'Escape' && this.open)
            this._close(); };
    }
    connectedCallback() { super.connectedCallback(); window.addEventListener('keydown', this._keyHandler); }
    disconnectedCallback() { super.disconnectedCallback(); window.removeEventListener('keydown', this._keyHandler); }
    render() {
        if (!this.open)
            return lit__WEBPACK_IMPORTED_MODULE_0__.nothing;
        return (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
      <div class="dialog-overlay" @click=${() => this._close()}>
        <div class="dialog" @click=${(e) => e.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Chroma Key Removal</span>
            <button class="dialog-close" @click=${() => this._close()}>&times;</button>
          </div>
          <div class="dialog-content">
            <div style="display:grid;grid-template-columns:140px 1fr;gap:10px 12px;align-items:center;">
              <label>Key color:</label>
              <input type="color" .value=${this._color} @input=${(e) => { this._color = e.target.value; this.requestUpdate(); }}>
              <label>Threshold (${this._threshold}%):</label>
              <input type="range" min="0" max="100" .value=${String(this._threshold)} @input=${(e) => { this._threshold = +e.target.value; this.requestUpdate(); }}>
              <label>Feather (${this._feather}%):</label>
              <input type="range" min="0" max="100" .value=${String(this._feather)} @input=${(e) => { this._feather = +e.target.value; this.requestUpdate(); }}>
              <label>Despill (${this._despill}%):</label>
              <input type="range" min="0" max="100" .value=${String(this._despill)} @input=${(e) => { this._despill = +e.target.value; this.requestUpdate(); }}>
              <label>Border (${this._border}px):</label>
              <input type="range" min="0" max="20" .value=${String(this._border)} @input=${(e) => { this._border = +e.target.value; this.requestUpdate(); }}>
            </div>
            <div style="font-size:12px;color:var(--vscode-descriptionForeground);margin-top:12px;">Result saved as a new file alongside the original image.</div>
          </div>
          <div class="dialog-footer">
            <button @click=${() => this._close()}>Cancel</button>
            <button @click=${() => this._apply()}>Apply &amp; Save</button>
          </div>
        </div>
      </div>`;
    }
    _close() { this.dispatchEvent(new CustomEvent('dialog-close')); }
    async _apply() {
        if (!this.imageUri) {
            return;
        }
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.src = this.imageUri;
        await new Promise(res => { img.onload = res; img.onerror = res; });
        const w = img.naturalWidth, h = img.naturalHeight;
        if (!w || !h) {
            return;
        }
        const cvs = document.createElement('canvas');
        cvs.width = w;
        cvs.height = h;
        const ctx = cvs.getContext('2d');
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, w, h);
        const d = imageData.data;
        const hex = this._color.replace('#', '');
        const keyR = parseInt(hex.substring(0, 2), 16);
        const keyG = parseInt(hex.substring(2, 4), 16);
        const keyB = parseInt(hex.substring(4, 6), 16);
        const maxDist = Math.sqrt(3 * 255 * 255);
        const threshDist = (this._threshold / 100) * maxDist;
        const featherDist = (this._feather / 100) * maxDist;
        const despillStr = this._despill / 100;
        for (let i = 0; i < d.length; i += 4) {
            if (d[i + 3] === 0) {
                continue;
            }
            const r = d[i], g = d[i + 1], b = d[i + 2];
            const dist = Math.sqrt((r - keyR) ** 2 + (g - keyG) ** 2 + (b - keyB) ** 2);
            if (dist < threshDist) {
                d[i + 3] = 0;
            }
            else if (featherDist > 0 && dist < threshDist + featherDist) {
                d[i + 3] = Math.round(((dist - threshDist) / featherDist) * d[i + 3]);
            }
            if (despillStr > 0 && keyG >= keyR && keyG >= keyB && g > r && g > b) {
                const spill = g - Math.max(r, b);
                const reduce = Math.round(spill * despillStr);
                d[i + 1] = Math.max(0, g - reduce);
                d[i] = Math.min(255, r + Math.round(reduce * 0.3));
                d[i + 2] = Math.min(255, b + Math.round(reduce * 0.3));
            }
        }
        ctx.putImageData(imageData, 0, 0);
        if (this._border > 0) {
            const eroded = ctx.getImageData(0, 0, w, h);
            this._erodeAlpha(eroded, w, h, this._border);
            ctx.putImageData(eroded, 0, 0);
        }
        const dataUrl = cvs.toDataURL('image/png');
        const resultName = (this.imageName || 'image.png').replace(/(\.[^.]+)?$/, '_chroma.png');
        this.dispatchEvent(new CustomEvent('chroma-save', { detail: { dataUrl, resultName } }));
        this._close();
    }
    _erodeAlpha(imageData, w, h, radius) {
        const src = new Uint8ClampedArray(imageData.data);
        const tmp = new Uint8Array(w * h);
        const out = imageData.data;
        for (let i = 0; i < w * h; i++) {
            tmp[i] = src[i * 4 + 3];
        }
        const horiz = new Uint8Array(w * h);
        for (let y = 0; y < h; y++) {
            for (let x = 0; x < w; x++) {
                let mn = 255;
                const x0 = Math.max(0, x - radius), x1 = Math.min(w - 1, x + radius);
                for (let nx = x0; nx <= x1; nx++) {
                    if (tmp[y * w + nx] < mn) {
                        mn = tmp[y * w + nx];
                    }
                }
                horiz[y * w + x] = mn;
            }
        }
        for (let y = 0; y < h; y++) {
            for (let x = 0; x < w; x++) {
                let mn = 255;
                const y0 = Math.max(0, y - radius), y1 = Math.min(h - 1, y + radius);
                for (let ny = y0; ny <= y1; ny++) {
                    if (horiz[ny * w + x] < mn) {
                        mn = horiz[ny * w + x];
                    }
                }
                out[(y * w + x) * 4 + 3] = mn;
            }
        }
    }
}
ChromaKeyDialog.properties = {
    open: { type: Boolean },
    imageUri: { type: String },
    imageName: { type: String },
    _color: { attribute: false },
    _threshold: { attribute: false },
    _feather: { attribute: false },
    _despill: { attribute: false },
    _border: { attribute: false },
};
ChromaKeyDialog.styles = _dialog_styles__WEBPACK_IMPORTED_MODULE_1__.dialogStyles;
customElements.define('chroma-key-dialog', ChromaKeyDialog);


/***/ }),
/* 25 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BatchRenameDialog: () => (/* binding */ BatchRenameDialog)
/* harmony export */ });
/* harmony import */ var lit__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2);
/* harmony import */ var _dialog_styles__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(15);
// @ts-ignore


class BatchRenameDialog extends lit__WEBPACK_IMPORTED_MODULE_0__.LitElement {
    constructor() {
        super(...arguments);
        this.open = false;
        this.count = 0;
        this._template = '<name>_<index>';
        this._startIndex = 0;
        this._keyHandler = (e) => {
            if (e.key === 'Escape' && this.open) {
                this._close();
            }
        };
    }
    connectedCallback() {
        super.connectedCallback();
        window.addEventListener('keydown', this._keyHandler);
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        window.removeEventListener('keydown', this._keyHandler);
    }
    render() {
        if (!this.open) {
            return lit__WEBPACK_IMPORTED_MODULE_0__.nothing;
        }
        return (0,lit__WEBPACK_IMPORTED_MODULE_0__.html) `
      <div class="dialog-overlay" @click=${() => this._close()}>
        <div class="dialog" @click=${(e) => e.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Batch Rename</span>
            <button class="dialog-close" @click=${() => this._close()}>&times;</button>
          </div>
          <div class="dialog-content">
            <div style="display:grid;grid-template-columns:160px 1fr;gap:8px;align-items:center;">
              <label>Selected frames</label>
              <div>${this.count}</div>

              <label>Name template</label>
              <input .value=${this._template} @input=${(e) => { this._template = e.target.value; }} placeholder="<name>_<index>">

              <label>Start index</label>
              <input type="number" .value=${String(this._startIndex)} @input=${(e) => { this._startIndex = parseInt(e.target.value || '0', 10) || 0; }}>
            </div>
            <div style="margin-top:10px;font-size:12px;color:var(--vscode-descriptionForeground);">
              Tokens: <strong>&lt;name&gt;</strong> original name, <strong>&lt;index&gt;</strong> running number.
            </div>
          </div>
          <div class="dialog-footer">
            <button @click=${() => this._close()}>Cancel</button>
            <button @click=${() => this._apply()} ?disabled=${this.count < 2}>Apply</button>
          </div>
        </div>
      </div>
    `;
    }
    _close() {
        this.dispatchEvent(new CustomEvent('dialog-close'));
    }
    _apply() {
        this.dispatchEvent(new CustomEvent('batch-rename-apply', {
            detail: {
                template: this._template || '<name>_<index>',
                startIndex: this._startIndex,
            },
        }));
        this._close();
    }
}
BatchRenameDialog.properties = {
    open: { type: Boolean },
    count: { type: Number },
    _template: { attribute: false },
    _startIndex: { attribute: false },
};
BatchRenameDialog.styles = _dialog_styles__WEBPACK_IMPORTED_MODULE_1__.dialogStyles;
customElements.define('batch-rename-dialog', BatchRenameDialog);


/***/ })
/******/ 	]);
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _components_sprite_editor_app__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1);

// Boot the app by adding the element to body
const app = document.createElement('sprite-editor-app');
document.body.appendChild(app);
// Basic styling: keep existing css loaded by extension HTML

})();

/******/ })()
;
//# sourceMappingURL=spriteEditor.js.map