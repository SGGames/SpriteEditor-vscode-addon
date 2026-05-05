// @ts-ignore
import { LitElement, html, nothing } from 'lit';
import { dialogStyles } from './dialog-styles';

export class ExportDialog extends LitElement {
  static properties = {
    open: { type: Boolean },
    format: { type: String },
    _format: { attribute: false },
  } as any;

  static styles = dialogStyles;

  open: boolean = false;
  format: string = 'json';
  private _format: string = 'json';

  updated(changed: Map<string, any>) {
    if ((changed.has('open') && this.open) || changed.has('format')) {
      if (this.format) { this._format = this.format; }
    }
  }

  private _keyHandler = (e: KeyboardEvent) => { if (e.key === 'Escape' && this.open) this._close(); };
  connectedCallback() { super.connectedCallback(); window.addEventListener('keydown', this._keyHandler); }
  disconnectedCallback() { super.disconnectedCallback(); window.removeEventListener('keydown', this._keyHandler); }

  render() {
    if (!this.open) return nothing;
    return html`
      <div class="dialog-overlay" @click=${() => this._close()}>
        <div class="dialog" @click=${(e: Event) => e.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Export Frames</span>
            <button class="dialog-close" @click=${() => this._close()}>&times;</button>
          </div>
          <div class="dialog-content">
            <div style="margin-bottom:12px;">
              <label style="display:block;margin-bottom:6px;">Format</label>
              <select .value=${this._format} @change=${(e: any) => { this._format = e.target.value; }}>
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

  private _close() { this.dispatchEvent(new CustomEvent('dialog-close')); }

  private _save() {
    this.dispatchEvent(new CustomEvent('export-save', { detail: this._format }));
    this._close();
  }
}

customElements.define('export-dialog', ExportDialog);
