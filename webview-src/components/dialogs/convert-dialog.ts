// @ts-ignore
import { LitElement, html, nothing } from 'lit';
import { dialogStyles } from './dialog-styles';

export class ConvertDialog extends LitElement {
  static properties = {
    open: { type: Boolean },
    _format: { attribute: false },
  } as any;

  static styles = dialogStyles;

  open: boolean = false;
  private _format: 'png' | 'jpg' | 'webp' = 'png';

  private _keyHandler = (e: KeyboardEvent) => { if (e.key === 'Escape' && this.open) this._close(); };
  connectedCallback() { super.connectedCallback(); window.addEventListener('keydown', this._keyHandler); }
  disconnectedCallback() { super.disconnectedCallback(); window.removeEventListener('keydown', this._keyHandler); }

  render() {
    if (!this.open) return nothing;
    return html`
      <div class="dialog-overlay" @click=${() => this._close()}>
        <div class="dialog" @click=${(e: Event) => e.stopPropagation()}>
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

  private _close() { this.dispatchEvent(new CustomEvent('dialog-close')); }

  private _apply() {
    this.dispatchEvent(new CustomEvent('convert-apply', { detail: this._format }));
    this._close();
  }
}

customElements.define('convert-dialog', ConvertDialog);
