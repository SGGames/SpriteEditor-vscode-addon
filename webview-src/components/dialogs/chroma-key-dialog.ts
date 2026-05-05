// @ts-ignore
import { LitElement, html, nothing } from 'lit';
import { dialogStyles } from './dialog-styles';

export class ChromaKeyDialog extends LitElement {
  static properties = {
    open: { type: Boolean },
    imageUri: { type: String },
    imageName: { type: String },
    _color: { attribute: false },
    _threshold: { attribute: false },
    _feather: { attribute: false },
    _despill: { attribute: false },
    _border: { attribute: false },
  } as any;

  static styles = dialogStyles;

  open: boolean = false;
  imageUri: string = '';
  imageName: string = '';
  private _color: string = '#00ff00';
  private _threshold: number = 15;
  private _feather: number = 10;
  private _despill: number = 50;
  private _border: number = 0;

  private _keyHandler = (e: KeyboardEvent) => { if (e.key === 'Escape' && this.open) this._close(); };
  connectedCallback() { super.connectedCallback(); window.addEventListener('keydown', this._keyHandler); }
  disconnectedCallback() { super.disconnectedCallback(); window.removeEventListener('keydown', this._keyHandler); }

  render() {
    if (!this.open) return nothing;
    return html`
      <div class="dialog-overlay" @click=${() => this._close()}>
        <div class="dialog" @click=${(e: Event) => e.stopPropagation()}>
          <div class="dialog-header">
            <span class="dialog-title">Chroma Key Removal</span>
            <button class="dialog-close" @click=${() => this._close()}>&times;</button>
          </div>
          <div class="dialog-content">
            <div style="display:grid;grid-template-columns:140px 1fr;gap:10px 12px;align-items:center;">
              <label>Key color:</label>
              <input type="color" .value=${this._color} @input=${(e: any) => { this._color = e.target.value; this.requestUpdate(); }}>
              <label>Threshold (${this._threshold}%):</label>
              <input type="range" min="0" max="100" .value=${String(this._threshold)} @input=${(e: any) => { this._threshold = +e.target.value; this.requestUpdate(); }}>
              <label>Feather (${this._feather}%):</label>
              <input type="range" min="0" max="100" .value=${String(this._feather)} @input=${(e: any) => { this._feather = +e.target.value; this.requestUpdate(); }}>
              <label>Despill (${this._despill}%):</label>
              <input type="range" min="0" max="100" .value=${String(this._despill)} @input=${(e: any) => { this._despill = +e.target.value; this.requestUpdate(); }}>
              <label>Border (${this._border}px):</label>
              <input type="range" min="0" max="20" .value=${String(this._border)} @input=${(e: any) => { this._border = +e.target.value; this.requestUpdate(); }}>
            </div>
            <div style="font-size:12px;color:var(--vscode-descriptionForeground);margin-top:12px;">Result saved as a new file alongside the original image.</div>
          </div>
          <div class="dialog-footer">
            <button @click=${() => this._close()}>Cancel</button>
            <button @click=${() => this._apply()}>Apply &amp; Save</button>
          </div>
        </div>
      </div>`;
  }

  private _close() { this.dispatchEvent(new CustomEvent('dialog-close')); }

  private async _apply() {
    if (!this.imageUri) { return; }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = this.imageUri;
    await new Promise(res => { img.onload = res; img.onerror = res; });
    const w = img.naturalWidth, h = img.naturalHeight;
    if (!w || !h) { return; }
    const cvs = document.createElement('canvas');
    cvs.width = w; cvs.height = h;
    const ctx = cvs.getContext('2d')!;
    ctx.drawImage(img, 0, 0);
    const imageData = ctx.getImageData(0, 0, w, h);
    const d = imageData.data;
    const hex = this._color.replace('#', '');
    const keyR = parseInt(hex.substring(0, 2), 16);
    const keyG = parseInt(hex.substring(2, 4), 16);
    const keyB = parseInt(hex.substring(4, 6), 16);
    const maxDist = Math.sqrt(3 * 255 * 255);
    const threshDist = (this._threshold / 100) * maxDist;
    const featherDist = (this._feather / 100) * maxDist;
    const despillStr = this._despill / 100;
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] === 0) { continue; }
      const r = d[i], g = d[i + 1], b = d[i + 2];
      const dist = Math.sqrt((r - keyR) ** 2 + (g - keyG) ** 2 + (b - keyB) ** 2);
      if (dist < threshDist) {
        d[i + 3] = 0;
      } else if (featherDist > 0 && dist < threshDist + featherDist) {
        d[i + 3] = Math.round(((dist - threshDist) / featherDist) * d[i + 3]);
      }
      if (despillStr > 0 && keyG >= keyR && keyG >= keyB && g > r && g > b) {
        const spill = g - Math.max(r, b);
        const reduce = Math.round(spill * despillStr);
        d[i + 1] = Math.max(0, g - reduce);
        d[i] = Math.min(255, r + Math.round(reduce * 0.3));
        d[i + 2] = Math.min(255, b + Math.round(reduce * 0.3));
      }
    }
    ctx.putImageData(imageData, 0, 0);
    if (this._border > 0) {
      const eroded = ctx.getImageData(0, 0, w, h);
      this._erodeAlpha(eroded, w, h, this._border);
      ctx.putImageData(eroded, 0, 0);
    }
    const dataUrl = cvs.toDataURL('image/png');
    const resultName = (this.imageName || 'image.png').replace(/(\.[^.]+)?$/, '_chroma.png');
    this.dispatchEvent(new CustomEvent('chroma-save', { detail: { dataUrl, resultName } }));
    this._close();
  }

  private _erodeAlpha(imageData: ImageData, w: number, h: number, radius: number) {
    const src = new Uint8ClampedArray(imageData.data);
    const tmp = new Uint8Array(w * h);
    const out = imageData.data;
    for (let i = 0; i < w * h; i++) { tmp[i] = src[i * 4 + 3]; }
    const horiz = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let mn = 255;
        const x0 = Math.max(0, x - radius), x1 = Math.min(w - 1, x + radius);
        for (let nx = x0; nx <= x1; nx++) { if (tmp[y * w + nx] < mn) { mn = tmp[y * w + nx]; } }
        horiz[y * w + x] = mn;
      }
    }
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let mn = 255;
        const y0 = Math.max(0, y - radius), y1 = Math.min(h - 1, y + radius);
        for (let ny = y0; ny <= y1; ny++) { if (horiz[ny * w + x] < mn) { mn = horiz[ny * w + x]; } }
        out[(y * w + x) * 4 + 3] = mn;
      }
    }
  }
}

customElements.define('chroma-key-dialog', ChromaKeyDialog);
