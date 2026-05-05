// @ts-ignore
import { LitElement, html, nothing } from 'lit';
import { dialogStyles } from './dialog-styles';

export class UnpackDialog extends LitElement {
  static properties = {
    open: { type: Boolean },
    folderUri: { type: String },
    _pattern: { attribute: false },
  } as any;

  static styles = dialogStyles;

  open: boolean = false;
  folderUri: string = '';
  private _pattern: string = '{name}.png';

  private _keyHandler = (e: KeyboardEvent) => { if (e.key === 'Escape' && this.open) this._close(); };
  connectedCallback() { super.connectedCallback(); window.addEventListener('keydown', this._keyHandler); }
  disconnectedCallback() { super.disconnectedCallback(); window.removeEventListener('keydown', this._keyHandler); }

  render() {
    if (!this.open) return nothing;
    return html`
      <div class="dialog-overlay" @click=${() => this._close()}>
        <div class="dialog" @click=${(e: Event) => e.stopPropagation()}>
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
              <input style="width:100%;box-sizing:border-box;" .value=${this._pattern} @input=${(e: any) => { this._pattern = e.target.value; }}>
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

  private _close() { this.dispatchEvent(new CustomEvent('dialog-close')); }

  private _confirm() {
    this.dispatchEvent(new CustomEvent('unpack-confirm', { detail: { folderUri: this.folderUri, pattern: this._pattern } }));
    this._close();
  }
}

customElements.define('unpack-dialog', UnpackDialog);
