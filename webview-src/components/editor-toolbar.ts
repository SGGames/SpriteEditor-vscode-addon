import { LitElement, html, css, nothing } from 'lit';

export class EditorToolbar extends LitElement {
  static properties = {
    multiCount: { type: Number },
    rectangleSelectEnabled: { type: Boolean },
    handMode: { type: Boolean },
    transformMode: { type: Boolean },
    guidelineToolMode: { type: Boolean },
    guidelineAddMode: { type: String },
    createMode: { type: Boolean },
    zoom: { type: Number }
  } as any;
  static styles = css`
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
    .zoom-label {
      display: inline-block;
      min-width: 40px;
      text-align: center;
      font-size: 12px;
      color: var(--vscode-descriptionForeground);
      user-select: none;
    }
  `;

  multiCount: number = 0;
  zoom: number = 1.0;
  rectangleSelectEnabled: boolean = false;
  handMode: boolean = false;
  transformMode: boolean = false;
  guidelineToolMode: boolean = false;
  guidelineAddMode: 'x' | 'y' | 'both' = 'both';
  createMode: boolean = false;
  private selectMenuOpen: boolean = false;
  private guidelineMenuOpen: boolean = false;
  private duplicateMenuOpen: boolean = false;
  private duplicateMargin: number = 0;

  private toggleSelectMenu(ev: Event) {
    ev.stopPropagation();
    this.selectMenuOpen = !this.selectMenuOpen;
    if (this.selectMenuOpen) { this.guidelineMenuOpen = false; }
    this.requestUpdate();
  }

  private toggleGuidelineMenu(ev: Event) {
    ev.stopPropagation();
    this.guidelineMenuOpen = !this.guidelineMenuOpen;
    if (this.guidelineMenuOpen) {
      this.selectMenuOpen = false;
      this.duplicateMenuOpen = false;
    }
    this.requestUpdate();
  }

  private toggleDuplicateMenu(ev: Event) {
    ev.stopPropagation();
    this.duplicateMenuOpen = !this.duplicateMenuOpen;
    if (this.duplicateMenuOpen) {
      this.selectMenuOpen = false;
      this.guidelineMenuOpen = false;
    }
    this.requestUpdate();
  }

  private dispatchDuplicate(mode: 'inplace' | 'direction', direction?: 'left' | 'right' | 'up' | 'down') {
    this.dispatchEvent(new CustomEvent('duplicate-frame', { detail: { mode, direction, margin: this.duplicateMargin } }));
    this.closeMenus();
  }

  private closeMenus() {
    if (!this.selectMenuOpen && !this.guidelineMenuOpen && !this.duplicateMenuOpen) { return; }
    this.selectMenuOpen = false;
    this.guidelineMenuOpen = false;
    this.duplicateMenuOpen = false;
    this.requestUpdate();
  }

  render() {
    return html`
      <div class="rows" @click=${() => this.closeMenus()}>
        <div class="row">
          <div class="group">
            <button @click=${() => this.dispatchEvent(new CustomEvent('undo'))}>↶</button>
            <button @click=${() => this.dispatchEvent(new CustomEvent('redo'))}>↷</button>
          </div>
          <div class="group">
            <button title="Zoom Out (Ctrl+−)" @click=${() => this.dispatchEvent(new CustomEvent('zoom-out'))}>−</button>
            <span class="zoom-label">${Math.round(this.zoom * 100)}%</span>
            <button title="Zoom In (Ctrl+=)" @click=${() => this.dispatchEvent(new CustomEvent('zoom-in'))}>+</button>
            <button title="Reset to 100% (Ctrl+0)" @click=${() => this.dispatchEvent(new CustomEvent('zoom-reset'))}>1:1</button>
            <button title="Fit to View" @click=${() => this.dispatchEvent(new CustomEvent('zoom-fit'))}>⊡</button>
          </div>
          <div class="group">
            <button title="Save (Ctrl+S)" @click=${() => this.dispatchEvent(new CustomEvent('save'))}>💾 Save</button>
            <button title="Export frames" @click=${() => this.dispatchEvent(new CustomEvent('open-export-dialog'))}>📤 Export</button>
          </div>
          <div class="group">
            <button title="Add frame" @click=${() => this.dispatchEvent(new CustomEvent('add-frame'))}>➕</button>
            <button title="Delete selected frame" @click=${() => this.dispatchEvent(new CustomEvent('delete-frame'))}>🗑️</button>
            <div class="split" @click=${(e: Event) => e.stopPropagation()}>
              <button class="main" title="Duplicate selected frame in place" @click=${() => this.dispatchDuplicate('inplace')}>📄</button>
              <button class="caret" title="Duplicate options" @click=${(e: Event) => this.toggleDuplicateMenu(e)}>▾</button>
              ${this.duplicateMenuOpen ? html`<div class="menu">
                <button @click=${() => this.dispatchDuplicate('inplace')}>In Place</button>
                <button @click=${() => this.dispatchDuplicate('direction', 'left')}>Left</button>
                <button @click=${() => this.dispatchDuplicate('direction', 'right')}>Right</button>
                <button @click=${() => this.dispatchDuplicate('direction', 'up')}>Up</button>
                <button @click=${() => this.dispatchDuplicate('direction', 'down')}>Down</button>
                <div style="display:flex;align-items:center;gap:8px;padding:6px 8px;border-top:1px solid var(--vscode-editorWidget-border);margin-top:2px;">
                  <label style="font-size:12px;color:var(--vscode-descriptionForeground);">Margin</label>
                  <input type="number" style="width:78px;" .value=${String(this.duplicateMargin)} @input=${(e: any) => { this.duplicateMargin = parseInt(e.target.value || '0', 10) || 0; }}>
                </div>
              </div>` : nothing}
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
            ${this.multiCount > 1 ? html`<button title="Batch rename selected frames" @click=${() => this.dispatchEvent(new CustomEvent('open-batch-rename'))}>🏷 Rename</button>` : nothing}
            <div class="split" @click=${(e: Event) => e.stopPropagation()}>
              <button title="Guideline tool: left click add guide, right click remove nearest" class="main ${this.guidelineToolMode ? 'active' : ''}" @click=${() => this.dispatchEvent(new CustomEvent('toggle-guideline-tool'))}>📏 Guideline</button>
              <button class="caret" title="Guideline options" @click=${(e: Event) => this.toggleGuidelineMenu(e)}>▾</button>
              ${this.guidelineMenuOpen ? html`<div class="menu">
                  <button class=${this.guidelineAddMode === 'x' ? 'checked' : ''} @click=${() => { this.dispatchEvent(new CustomEvent('set-guideline-add-mode', { detail: 'x' })); this.closeMenus(); }}>Add X line</button>
                  <button class=${this.guidelineAddMode === 'y' ? 'checked' : ''} @click=${() => { this.dispatchEvent(new CustomEvent('set-guideline-add-mode', { detail: 'y' })); this.closeMenus(); }}>Add Y line</button>
                  <button class=${this.guidelineAddMode === 'both' ? 'checked' : ''} @click=${() => { this.dispatchEvent(new CustomEvent('set-guideline-add-mode', { detail: 'both' })); this.closeMenus(); }}>Both</button>
                </div>` : nothing}
            </div>
            <div class="split" @click=${(e: Event) => e.stopPropagation()}>
              <button title="Toggle rectangle multi-select" class="main ${this.rectangleSelectEnabled ? 'active' : ''}" @click=${() => this.dispatchEvent(new CustomEvent('toggle-rect-select'))}>▭ Select tool</button>
              <button class="caret" title="Selection options" @click=${(e: Event) => this.toggleSelectMenu(e)}>▾</button>
              ${this.selectMenuOpen ? html`<div class="menu">
                  <button @click=${() => { this.dispatchEvent(new CustomEvent('select-all')); this.closeMenus(); }}>Select all</button>
                  <button @click=${() => { this.dispatchEvent(new CustomEvent('deselect-all')); this.closeMenus(); }}>Deselect all</button>
                </div>` : nothing}
            </div>
            
          </div>
          <div class="group">
            <button title="Scale to fit PNG" @click=${() => this.dispatchEvent(new CustomEvent('scale-to-png'))}>📐 Scale</button>
            <button title="Unpack frames to PNG files" @click=${() => this.dispatchEvent(new CustomEvent('open-unpack-dialog'))}>🗂️ Unpack</button>
            <button title="Split image into grid frames" @click=${() => this.dispatchEvent(new CustomEvent('open-split-dialog'))}>🧩 Split/Grid</button>
            <button title="Image edit tools" @click=${() => this.dispatchEvent(new CustomEvent('open-edit-dialog'))}>🧪 Edit Image</button>
          </div>
          <div class="spacer"></div>
          ${this.multiCount > 1 ? html`<div class="group">
              <label>Align:</label>
              <button title="Align Left" aria-label="Align Left" @click=${() => this.dispatchEvent(new CustomEvent('align',{detail:'left'}))}>↤</button>
              <button title="Align Horizontal Center" aria-label="Align Horizontal Center" @click=${() => this.dispatchEvent(new CustomEvent('align',{detail:'center'}))}>↔</button>
              <button title="Align Right" aria-label="Align Right" @click=${() => this.dispatchEvent(new CustomEvent('align',{detail:'right'}))}>↦</button>
              <button title="Align Top" aria-label="Align Top" @click=${() => this.dispatchEvent(new CustomEvent('align',{detail:'top'}))}>↥</button>
              <button title="Align Vertical Center" aria-label="Align Vertical Center" @click=${() => this.dispatchEvent(new CustomEvent('align',{detail:'middle'}))}>↕</button>
              <button title="Align Bottom" aria-label="Align Bottom" @click=${() => this.dispatchEvent(new CustomEvent('align',{detail:'bottom'}))}>↧</button>
            </div>` : nothing}
        </div>
      </div>
    `;
  }
}

customElements.define('editor-toolbar', EditorToolbar);
