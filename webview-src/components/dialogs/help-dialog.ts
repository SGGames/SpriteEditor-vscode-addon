// @ts-ignore
import { LitElement, html, nothing } from 'lit';
import { dialogStyles } from './dialog-styles';

export class HelpDialog extends LitElement {
  static properties = { open: { type: Boolean } } as any;
  static styles = dialogStyles;

  open: boolean = false;

  private _keyHandler = (e: KeyboardEvent) => { if (e.key === 'Escape' && this.open) this._close(); };
  connectedCallback() { super.connectedCallback(); window.addEventListener('keydown', this._keyHandler); }
  disconnectedCallback() { super.disconnectedCallback(); window.removeEventListener('keydown', this._keyHandler); }

  render() {
    if (!this.open) return nothing;
    return html`
      <div class="dialog-overlay" @click=${() => this._close()}>
        <div class="dialog" @click=${(e: Event) => e.stopPropagation()}>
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

  private _close() { this.dispatchEvent(new CustomEvent('dialog-close')); }
}

customElements.define('help-dialog', HelpDialog);
