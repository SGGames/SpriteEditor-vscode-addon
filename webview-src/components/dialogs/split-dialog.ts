// @ts-ignore
import { LitElement, html, nothing } from 'lit';
import { dialogStyles } from './dialog-styles';

export class SplitDialog extends LitElement {
  static properties = {
    open: { type: Boolean },
    _pattern: { attribute: false },
    _mode: { attribute: false },
    _cellW: { attribute: false },
    _cellH: { attribute: false },
    _rows: { attribute: false },
    _cols: { attribute: false },
    _count: { attribute: false },
    _startIndex: { attribute: false },
  } as any;

  static styles = dialogStyles;

  open: boolean = false;
  private _pattern: string = 'frame_<index>';
  private _mode: 'cell' | 'grid' = 'cell';
  private _cellW: number = 64;
  private _cellH: number = 64;
  private _rows: number = 4;
  private _cols: number = 4;
  private _count: number = 0;
  private _startIndex: number = 0;

  private _keyHandler = (e: KeyboardEvent) => { if (e.key === 'Escape' && this.open) this._close(); };
  connectedCallback() { super.connectedCallback(); window.addEventListener('keydown', this._keyHandler); }
  disconnectedCallback() { super.disconnectedCallback(); window.removeEventListener('keydown', this._keyHandler); }

  render() {
    if (!this.open) return nothing;
    return html`
      <div class="dialog-overlay" @click=${() => this._close()}>
        <div class="dialog" @click=${(e: Event) => e.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Split / Grid</span>
            <button class="dialog-close" @click=${() => this._close()}>&times;</button>
          </div>
          <div class="dialog-content">
            <div style="display:grid;grid-template-columns:120px 1fr;gap:8px;align-items:center;">
              <label>Name pattern</label>
              <input .value=${this._pattern} @input=${(e: any) => { this._pattern = e.target.value; }}>
              <label>Mode</label>
              <select .value=${this._mode} @change=${(e: any) => { this._mode = e.target.value; this.requestUpdate(); }}>
                <option value="cell">Cell size</option>
                <option value="grid">Rows / Cols</option>
              </select>
              ${this._mode === 'cell' ? html`
                <label>Cell width</label><input type="number" min="1" .value=${String(this._cellW)} @input=${(e: any) => { this._cellW = parseInt(e.target.value || '0') || 1; }}>
                <label>Cell height</label><input type="number" min="1" .value=${String(this._cellH)} @input=${(e: any) => { this._cellH = parseInt(e.target.value || '0') || 1; }}>
              ` : html`
                <label>Rows</label><input type="number" min="1" .value=${String(this._rows)} @input=${(e: any) => { this._rows = parseInt(e.target.value || '0') || 1; }}>
                <label>Cols</label><input type="number" min="1" .value=${String(this._cols)} @input=${(e: any) => { this._cols = parseInt(e.target.value || '0') || 1; }}>
              `}
              <label>Count (0=all)</label>
              <input type="number" min="0" .value=${String(this._count)} @input=${(e: any) => { this._count = parseInt(e.target.value || '0') || 0; }}>
              <label>Start index</label>
              <input type="number" min="0" .value=${String(this._startIndex)} @input=${(e: any) => { this._startIndex = parseInt(e.target.value || '0') || 0; }}>
            </div>
            <div style="font-size:12px;color:var(--vscode-descriptionForeground);margin-top:8px;">Pattern tokens: &lt;index&gt;, &lt;row&gt;, &lt;col&gt;, &lt;auto_inc&gt;</div>
          </div>
          <div class="dialog-footer">
            <button @click=${() => this._close()}>Cancel</button>
            <button @click=${() => this._apply()}>Split</button>
          </div>
        </div>
      </div>`;
  }

  private _close() { this.dispatchEvent(new CustomEvent('dialog-close')); }

  private _apply() {
    this.dispatchEvent(new CustomEvent('split-apply', {
      detail: {
        pattern: this._pattern,
        mode: this._mode,
        cellW: this._cellW,
        cellH: this._cellH,
        rows: this._rows,
        cols: this._cols,
        count: this._count,
        startIndex: this._startIndex,
      }
    }));
    this._close();
  }
}

customElements.define('split-dialog', SplitDialog);
