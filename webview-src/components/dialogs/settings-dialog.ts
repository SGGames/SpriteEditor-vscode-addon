// @ts-ignore
import { LitElement, html, nothing } from 'lit';
import { dialogStyles } from './dialog-styles';

export class SettingsDialog extends LitElement {
  static properties = {
    open: { type: Boolean },
    exportFormat: { type: String },
    showGuideline: { type: Boolean },
    showGrid: { type: Boolean },
    gridSize: { type: Number },
    backgroundColor: { type: String },
    undoMaxSteps: { type: Number },
    _tab: { attribute: false },
    _path: { attribute: false },
  } as any;

  static styles = dialogStyles;

  open: boolean = false;
  exportFormat: string = 'json';
  showGuideline: boolean = true;
  showGrid: boolean = true;
  gridSize: number = 20;
  backgroundColor: string = '#1e1e1e';
  undoMaxSteps: number = 50;
  private _tab: 'storage' | 'grid' | 'undo' | 'export' = 'storage';
  /** Internal — not pushed back as attribute to avoid cursor-reset on the input */
  private _path: string = '';

  updated(changed: Map<string, any>) {
    // Sync internal path input from prop only on open, to avoid cursor-reset while typing
    if (changed.has('open') && this.open) {
      const pathProp = (this as any).settingsPath ?? '';
      this._path = pathProp;
    }
  }

  private _keyHandler = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && this.open) {
      this._close();
    }
  };
  connectedCallback() { super.connectedCallback(); window.addEventListener('keydown', this._keyHandler); }
  disconnectedCallback() { super.disconnectedCallback(); window.removeEventListener('keydown', this._keyHandler); }

  private _emit(key: string, value: any) {
    this.dispatchEvent(new CustomEvent('settings-change', { detail: { key, value } }));
  }

  render() {
    if (!this.open) {
      return nothing;
    }
    return html`
      <div class="dialog-overlay" @click=${() => this._close()}>
        <div class="dialog" @click=${(e: Event) => e.stopPropagation()}>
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

            ${this._tab === 'storage' ? html`
              <div style="display:grid;grid-template-columns:160px 1fr;gap:8px;align-items:center;">
                <label>Settings file</label>
                <input .value=${this._path} @input=${(e: any) => { this._path = e.target.value; }} placeholder="SpriteEditor.Settings.json">
              </div>
              <div style="display:flex;gap:8px;justify-content:flex-start;margin-top:12px;">
                <button @click=${() => this.dispatchEvent(new CustomEvent('load-defaults'))}>Load defaults</button>
                <button @click=${() => this.dispatchEvent(new CustomEvent('save-defaults'))}>Save defaults</button>
                <button @click=${() => this.dispatchEvent(new CustomEvent('load-file', { detail: this._path }))}>Load file...</button>
                <button @click=${() => this.dispatchEvent(new CustomEvent('save-file', { detail: this._path }))}>Save file...</button>
              </div>
            ` : nothing}

            ${this._tab === 'grid' ? html`
              <div style="display:grid;grid-template-columns:160px 1fr;gap:8px;align-items:center;">
                <label>Show guideline</label>
                <div style="display:flex;align-items:center;gap:8px;">
                  <input type="checkbox" .checked=${this.showGuideline} @change=${(e: any) => this._emit('showGuideline', !!e.target.checked)}>
                  <button @click=${() => this.dispatchEvent(new CustomEvent('clear-guidelines'))}>Clear all guidelines</button>
                </div>

                <label>Show grid</label>
                <div style="display:flex;align-items:center;gap:8px;">
                  <input type="checkbox" .checked=${this.showGrid} @change=${(e: any) => this._emit('showGrid', !!e.target.checked)}>
                  <label style="min-width:unset;">Size</label>
                  <input type="number" min="4" max="256" style="width:80px;" .value=${String(this.gridSize)}
                    @input=${(e: any) => this._emit('gridSize', Math.max(4, Math.min(256, parseInt(e.target.value || '20') || 20)))}>
                </div>

                <label>Background color</label>
                <div style="display:flex;align-items:center;gap:8px;">
                  <input type="color" .value=${this.backgroundColor} @input=${(e: any) => this._emit('backgroundColor', e.target.value)}>
                  <input .value=${this.backgroundColor} @input=${(e: any) => {
                    if (e.target.value) {
                      this._emit('backgroundColor', e.target.value);
                    }
                  }}>
                </div>
              </div>
            ` : nothing}

            ${this._tab === 'undo' ? html`
              <div style="display:grid;grid-template-columns:160px 1fr;gap:8px;align-items:center;">
                <label>Undo max steps</label>
                <input type="number" min="5" max="500" .value=${String(this.undoMaxSteps)}
                  @input=${(e: any) => this._emit('undoMaxSteps', Math.max(5, Math.min(500, parseInt(e.target.value || '50') || 50)))}>
              </div>
            ` : nothing}

            ${this._tab === 'export' ? html`
              <div style="display:grid;grid-template-columns:160px 1fr;gap:8px;align-items:center;">
                <label>Default export format</label>
                <select .value=${this.exportFormat} @change=${(e: any) => this._emit('exportFormat', e.target.value)}>
                  <option value="json">JSON (Pixi/Phaser)</option>
                  <option value="plist">Plist (Cocos2d)</option>
                  <option value="libgdx">LibGDX Atlas</option>
                  <option value="custom">Custom</option>
                </select>
              </div>
            ` : nothing}
          </div>
          <div class="dialog-footer">
            <button @click=${() => this._close()}>Close</button>
          </div>
        </div>
      </div>`;
  }

  private _close() { this.dispatchEvent(new CustomEvent('dialog-close')); }
}

customElements.define('settings-dialog', SettingsDialog);
