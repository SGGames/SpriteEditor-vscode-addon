// @ts-ignore
import { LitElement, html, nothing } from 'lit';
import { dialogStyles } from './dialog-styles';

export class BatchRenameDialog extends LitElement {
  static properties = {
    open: { type: Boolean },
    count: { type: Number },
    _template: { attribute: false },
    _startIndex: { attribute: false },
  } as any;

  static styles = dialogStyles;

  open: boolean = false;
  count: number = 0;
  private _template: string = '<name>_<index>';
  private _startIndex: number = 0;

  private _keyHandler = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && this.open) {
      this._close();
    }
  };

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
      return nothing;
    }
    return html`
      <div class="dialog-overlay" @click=${() => this._close()}>
        <div class="dialog" @click=${(e: Event) => e.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Batch Rename</span>
            <button class="dialog-close" @click=${() => this._close()}>&times;</button>
          </div>
          <div class="dialog-content">
            <div style="display:grid;grid-template-columns:160px 1fr;gap:8px;align-items:center;">
              <label>Selected frames</label>
              <div>${this.count}</div>

              <label>Name template</label>
              <input .value=${this._template} @input=${(e: any) => { this._template = e.target.value; }} placeholder="<name>_<index>">

              <label>Start index</label>
              <input type="number" .value=${String(this._startIndex)} @input=${(e: any) => { this._startIndex = parseInt(e.target.value || '0', 10) || 0; }}>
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

  private _close() {
    this.dispatchEvent(new CustomEvent('dialog-close'));
  }

  private _apply() {
    this.dispatchEvent(new CustomEvent('batch-rename-apply', {
      detail: {
        template: this._template || '<name>_<index>',
        startIndex: this._startIndex,
      },
    }));
    this._close();
  }
}

customElements.define('batch-rename-dialog', BatchRenameDialog);
