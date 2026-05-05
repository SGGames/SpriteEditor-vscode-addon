import { LitElement, html, css } from 'lit';

export class ImageEditor extends LitElement {
  static properties = {
    open: { type: Boolean },
    src: { type: String },
    name: { type: String }
  };
  static styles = css`
    :host { position:relative; display:block; }
    .overlay { position:fixed; left:0;top:0;right:0;bottom:0; display:flex; align-items:center; justify-content:center; background:rgba(0,0,0,0.6); z-index:10000; }
    .panel { background:var(--vscode-editor-background); padding:12px; border-radius:6px; box-shadow:0 6px 24px rgba(0,0,0,0.6); min-width:600px; max-width:90%; max-height:90%; overflow:auto; }
    canvas { border:1px solid var(--vscode-editorWidget-border); display:block; margin-bottom:8px; }
    .controls { display:flex; gap:8px; align-items:center; margin-bottom:8px; }
  `;

  open = false;
  src?: string;
  name?: string;

  private canvas?: HTMLCanvasElement;
  private ctx?: CanvasRenderingContext2D | null;
  private img: HTMLImageElement | null = null;
  private rotation = 0;
  private cropStart: {x:number,y:number}|null = null;
  private cropRect: {x:number,y:number,w:number,h:number}|null = null;
  private brightness = 0;
  private contrast = 0;

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('open-image-editor', (ev:any) => {
      this.src = ev.detail.uri;
      this.name = ev.detail.name;
      this.open = true;
      this.updateComplete.then(()=> this._initCanvas());
    });
  }

  render() {
    if (!this.open) { return html``; }
    return html`
      <div class="overlay">
        <div class="panel">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <div><strong>Image Editor</strong> ${this.name||''}</div>
            <div>
              <button @click=${()=>this._close()}>Close</button>
            </div>
          </div>
          <canvas id="editor-canvas"></canvas>
          <div class="controls">
            <button @click=${()=>this._rotate(90)}>Rotate 90</button>
            <button @click=${()=>this._resetTransform()}>Reset</button>
            <label>Brightness</label>
            <input type="range" min="-100" max="100" .value=${String(this.brightness)} @input=${(e:any)=>{ this.brightness = parseInt(e.target.value); this._applyFilters(); }}>
            <label>Contrast</label>
            <input type="range" min="-100" max="100" .value=${String(this.contrast)} @input=${(e:any)=>{ this.contrast = parseInt(e.target.value); this._applyFilters(); }}>
            <button @click=${()=>this._startCrop()}>Crop</button>
            <button @click=${()=>this._applyCrop()}>Apply Crop</button>
            <button @click=${()=>this._save()}>Save</button>
          </div>
        </div>
      </div>
    `;
  }

  async _initCanvas() {
    this.canvas = this.shadowRoot!.getElementById('editor-canvas') as HTMLCanvasElement;
    this.ctx = this.canvas.getContext('2d');
    if (!this.src) { return; }
    this.img = new Image();
    this.img.crossOrigin = 'anonymous';
    this.img.src = this.src;
    await new Promise(res=>{ this.img!.onload = res; this.img!.onerror = res; });
    if (!this.img) { return; }
    this.canvas.width = this.img.naturalWidth;
    this.canvas.height = this.img.naturalHeight;
    this._drawImage();
    // attach crop mouse handlers
    this.canvas.addEventListener('mousedown', this._onMouseDown.bind(this));
    this.canvas.addEventListener('mousemove', this._onMouseMove.bind(this));
    this.canvas.addEventListener('mouseup', this._onMouseUp.bind(this));
  }

  _drawImage() {
    if (!this.canvas || !this.ctx || !this.img) { return; }
    const c = this.canvas; const ctx = this.ctx;
    ctx.save();
    ctx.clearRect(0,0,c.width,c.height);
    // apply rotation by drawing into temp canvas if needed
    ctx.drawImage(this.img, 0,0);
    ctx.restore();
    this._applyFilters();
  }

  _applyFilters() {
    if (!this.canvas || !this.ctx) { return; }
    const ctx = this.ctx; const c = this.canvas;
    const imageData = ctx.getImageData(0,0,c.width,c.height);
    const data = imageData.data;
    const br = this.brightness; // -100..100
    const co = this.contrast; // -100..100
    const contrastFactor = (259 * (co + 255)) / (255 * (259 - co));
    for (let i=0;i<data.length;i+=4) {
      let r = data[i]; let g = data[i+1]; let b = data[i+2];
      // brightness
      r = r + br; g = g + br; b = b + br;
      // contrast
      r = contrastFactor * (r - 128) + 128;
      g = contrastFactor * (g - 128) + 128;
      b = contrastFactor * (b - 128) + 128;
      data[i] = Math.max(0, Math.min(255, r));
      data[i+1] = Math.max(0, Math.min(255, g));
      data[i+2] = Math.max(0, Math.min(255, b));
    }
    ctx.putImageData(imageData, 0, 0);
    // redraw crop rect if present
    if (this.cropRect) {
      ctx.strokeStyle = '#ff8800'; ctx.lineWidth = 2; ctx.setLineDash([6,4]);
      ctx.strokeRect(this.cropRect.x, this.cropRect.y, this.cropRect.w, this.cropRect.h);
      ctx.setLineDash([]);
    }
  }

  _rotate(deg: number) {
    // simple rotation: rotate canvas content
    if (!this.canvas || !this.img) { return; }
    this.rotation = (this.rotation + deg) % 360;
    // create temp canvas
    const tmp = document.createElement('canvas');
    const tw = this.img.naturalWidth; const th = this.img.naturalHeight;
    if (this.rotation % 180 !== 0) {
      tmp.width = th; tmp.height = tw;
    } else { tmp.width = tw; tmp.height = th; }
    const tctx = tmp.getContext('2d')!;
    tctx.save();
    // translate/rotate
    tctx.translate(tmp.width/2, tmp.height/2);
    tctx.rotate(this.rotation * Math.PI / 180);
    tctx.drawImage(this.img, -tw/2, -th/2);
    tctx.restore();
    // replace img data
    const dataUrl = tmp.toDataURL('image/png');
    this.img = new Image();
    this.img.src = dataUrl;
    this.img.onload = () => {
      this.canvas!.width = this.img!.naturalWidth;
      this.canvas!.height = this.img!.naturalHeight;
      this._drawImage();
    };
  }

  _resetTransform() {
    this.rotation = 0; this.brightness = 0; this.contrast = 0; this.cropRect = null; this._drawImage();
  }

  _startCrop() {
    this.cropRect = null;
  }

  _onMouseDown(ev: MouseEvent) {
    if (!this.canvas) { return; }
    const rect = this.canvas.getBoundingClientRect();
    this.cropStart = { x: Math.round(ev.clientX - rect.left), y: Math.round(ev.clientY - rect.top) };
    this.cropRect = null;
  }
  _onMouseMove(ev: MouseEvent) {
    if (!this.canvas || !this.cropStart) { return; }
    const rect = this.canvas.getBoundingClientRect();
    const x = Math.round(ev.clientX - rect.left); const y = Math.round(ev.clientY - rect.top);
    const sx = Math.min(this.cropStart.x, x); const sy = Math.min(this.cropStart.y, y);
    const w = Math.abs(x - this.cropStart.x); const h = Math.abs(y - this.cropStart.y);
    this.cropRect = { x: sx, y: sy, w, h };
    this._drawImage();
  }
  _onMouseUp() { this.cropStart = null; }

  _applyCrop() {
    if (!this.cropRect || !this.canvas || !this.ctx) { return; }
    const tmp = document.createElement('canvas');
    tmp.width = this.cropRect.w; tmp.height = this.cropRect.h;
    const tctx = tmp.getContext('2d')!;
    tctx.drawImage(this.canvas, this.cropRect.x, this.cropRect.y, this.cropRect.w, this.cropRect.h, 0,0,this.cropRect.w,this.cropRect.h);
    const dataUrl = tmp.toDataURL('image/png');
    this.img = new Image(); this.img.src = dataUrl; this.img.onload = () => { this.canvas!.width = this.img!.naturalWidth; this.canvas!.height = this.img!.naturalHeight; this._drawImage(); };
    this.cropRect = null;
  }

  _save() {
    if (!this.canvas) { return; }
    const dataUrl = this.canvas.toDataURL('image/png');
    (window as any).acquireVsCodeApi().postMessage({ type: 'saveEditedImage', dataUrl, name: this.name });
  }

  _close() { this.open = false; }
}

customElements.define('image-editor', ImageEditor);
