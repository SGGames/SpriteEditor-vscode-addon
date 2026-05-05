// @ts-ignore
import { LitElement, html, nothing } from 'lit';
import { dialogStyles } from './dialog-styles';

export class EditDialog extends LitElement {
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

  private _close() { this.dispatchEvent(new CustomEvent('dialog-close')); }
}

customElements.define('edit-dialog', EditDialog);
