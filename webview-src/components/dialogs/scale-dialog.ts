// @ts-ignore
import { LitElement, html, nothing } from 'lit';
import { dialogStyles } from './dialog-styles';

export class ScaleDialog extends LitElement {
  static properties = {
    open: { type: Boolean },
    metaW: { type: Number },
    metaH: { type: Number },
    pngW: { type: Number },
    pngH: { type: Number },
    _targetW: { attribute: false },
    _targetH: { attribute: false },
  } as any;

  static styles = dialogStyles;

  open: boolean = false;
  metaW: number = 0;
  metaH: number = 0;
  pngW: number = 0;
  pngH: number = 0;
  private _targetW: number = 0;
  private _targetH: number = 0;

  private _keyHandler = (e: KeyboardEvent) => { if (e.key === 'Escape' && this.open) this._close(); };
  connectedCallback() { super.connectedCallback(); window.addEventListener('keydown', this._keyHandler); }
  disconnectedCallback() { super.disconnectedCallback(); window.removeEventListener('keydown', this._keyHandler); }

  updated(changed: Map<string, any>) {
    if (changed.has('open') && this.open) {
      this._targetW = this.pngW || this.metaW;
      this._targetH = this.pngH || this.metaH;
    }
  }

  render() {
    if (!this.open) return nothing;
    return html`
      <div class="dialog-overlay" @click=${() => this._close()}>
        <div class="dialog" @click=${(e: Event) => e.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Scale to PNG Size</span>
            <button class="dialog-close" @click=${() => this._close()}>&times;</button>
          </div>
          <form @submit=${(e: Event) => { e.preventDefault(); this._apply(); }}>
            <div class="dialog-content">
              <div style="margin-bottom:8px;">Atlas(meta): ${this.metaW}×${this.metaH} — PNG: ${this.pngW || '?'}×${this.pngH || '?'}</div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:center;">
                <label>New width:</label>
                <input type="number" .value=${String(this._targetW)} @input=${(e: any) => { this._targetW = parseInt(e.target.value) || 0; }}>
                <label>New height:</label>
                <input type="number" .value=${String(this._targetH)} @input=${(e: any) => { this._targetH = parseInt(e.target.value) || 0; }}>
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

  private _close() { this.dispatchEvent(new CustomEvent('dialog-close')); }

  private _apply() {
    if (!this._targetW || !this._targetH) { alert('Please enter valid width and height values.'); return; }
    this.dispatchEvent(new CustomEvent('scale-apply', { detail: { newWidth: this._targetW, newHeight: this._targetH } }));
    this._close();
  }
}

customElements.define('scale-dialog', ScaleDialog);
