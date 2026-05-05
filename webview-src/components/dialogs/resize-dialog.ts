// @ts-ignore
import { LitElement, html, nothing } from 'lit';
import { dialogStyles } from './dialog-styles';

export class ResizeDialog extends LitElement {
  static properties = {
    open: { type: Boolean },
    _mode: { attribute: false },
    _customSpec: { attribute: false },
  } as any;

  static styles = dialogStyles;

  open: boolean = false;
  private _mode: '25' | '50' | '75' | 'custom' = '50';
  private _customSpec: string = '';

  private _keyHandler = (e: KeyboardEvent) => { if (e.key === 'Escape' && this.open) this._close(); };
  connectedCallback() { super.connectedCallback(); window.addEventListener('keydown', this._keyHandler); }
  disconnectedCallback() { super.disconnectedCallback(); window.removeEventListener('keydown', this._keyHandler); }

  render() {
    if (!this.open) return nothing;
    return html`
      <div class="dialog-overlay" @click=${() => this._close()}>
        <div class="dialog" @click=${(e: Event) => e.stopPropagation()}>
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
              ${this._mode === 'custom' ? html`
                <input .value=${this._customSpec} placeholder="800x600 or max:1024" @input=${(e: any) => { this._customSpec = e.target.value; }}>
              ` : nothing}
            </div>
          </div>
          <div class="dialog-footer">
            <button @click=${() => this._close()}>Cancel</button>
            <button @click=${() => this._apply()}>Resize...</button>
          </div>
        </div>
      </div>`;
  }

  private _close() { this.dispatchEvent(new CustomEvent('dialog-close')); }

  private _apply() {
    this.dispatchEvent(new CustomEvent('resize-apply', { detail: { mode: this._mode, customSpec: this._customSpec } }));
    this._close();
  }
}

customElements.define('resize-dialog', ResizeDialog);
