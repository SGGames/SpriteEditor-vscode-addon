import { LitElement, html, css, nothing } from 'lit';

export class PropertiesPanel extends LitElement {
  static properties = {
    frame: { type: Object },
    selectedNames: { type: Array },
    frames: { type: Object },
    imageUri: { type: String },
    imageWidth: { type: Number },
    imageHeight: { type: Number },
    createMode: { type: Boolean },
    createPattern: { type: String }
  };
  static styles = css`
    :host {
      display: block;
      padding: 12px;
      width: 300px;
      box-sizing: border-box;
      color: var(--vscode-foreground);
    }
    .panel {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .section-title {
      margin: 0;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.02em;
      text-transform: uppercase;
      color: var(--vscode-descriptionForeground);
    }
    .create-card,
    .preview-card,
    .form-card,
    .multi-card,
    .empty-card {
      border: 1px solid var(--vscode-editorWidget-border);
      border-radius: 8px;
      background: color-mix(in srgb, var(--vscode-editor-background) 92%, white 8%);
      padding: 12px;
      box-sizing: border-box;
    }
    .create-card {
      background: rgba(0, 204, 68, 0.08);
    }
    .create-head,
    .card-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 10px;
    }
    .create-head strong,
    .card-head strong {
      font-size: 14px;
    }
    .hint,
    .subtle,
    .meta-line {
      font-size: 12px;
      color: var(--vscode-descriptionForeground);
    }
    .create-input,
    .field input {
      width: 100%;
      box-sizing: border-box;
      border: 1px solid var(--vscode-input-border, var(--vscode-editorWidget-border));
      background: var(--vscode-input-background);
      color: var(--vscode-input-foreground);
      border-radius: 6px;
      padding: 8px 10px;
      min-height: 34px;
    }
    .preview-card {
      display: grid;
      gap: 10px;
    }
    .preview-stage {
      min-height: 128px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid var(--vscode-editorWidget-border);
      border-radius: 8px;
      background:
        linear-gradient(45deg, rgba(255,255,255,0.04) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.04) 75%),
        linear-gradient(45deg, rgba(255,255,255,0.04) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.04) 75%),
        var(--vscode-editor-background);
      background-size: 16px 16px;
      background-position: 0 0, 8px 8px;
      overflow: hidden;
    }
    .preview-canvas {
      max-width: 100%;
      max-height: 160px;
      image-rendering: pixelated;
      image-rendering: crisp-edges;
    }
    .preview-stats {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .stat-chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 9px;
      border-radius: 999px;
      border: 1px solid var(--vscode-editorWidget-border);
      background: var(--vscode-badge-background, rgba(127,127,127,0.12));
      color: var(--vscode-badge-foreground, var(--vscode-foreground));
      font-size: 12px;
    }
    .form-card,
    .multi-card {
      display: grid;
      gap: 12px;
    }
    .field-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }
    .field {
      display: grid;
      gap: 6px;
    }
    .field.full {
      grid-column: 1 / -1;
    }
    .field label {
      font-size: 12px;
      font-weight: 600;
      color: var(--vscode-descriptionForeground);
    }
    .actions {
      display: flex;
      justify-content: flex-end;
    }
    .primary-button {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      border: 1px solid color-mix(in srgb, var(--vscode-button-background) 70%, black 30%);
      border-radius: 8px;
      background: var(--vscode-button-background);
      color: var(--vscode-button-foreground);
      min-height: 36px;
      padding: 0 14px;
      cursor: pointer;
      font-weight: 600;
    }
    .primary-button:hover {
      background: var(--vscode-button-hoverBackground);
    }
    .empty-card {
      display: grid;
      gap: 6px;
      text-align: center;
      justify-items: center;
      padding-block: 20px;
    }
    .empty-icon {
      font-size: 24px;
    }
  `;

  frame: any = null;
  selectedNames: string[] = [];
  frames: any = {};
  imageUri?: string;
  imageWidth?: number;
  imageHeight?: number;
  createMode: boolean = false;
  createPattern: string = 'frame_<auto_inc>';
  private _focusRequested: boolean = false;
  private _previewImage: HTMLImageElement | null = null;
  private _previewImageSrc?: string;
  private _animationMode: boolean = false;
  private _animationPlaying: boolean = false;
  private _animationSpeed: string = '1';
  private _animationFrameIndex: number = 0;
  private _animationSource: 'selected' | 'pattern' = 'selected';
  private _animationPattern: string = '';
  private _animationTimer: number | undefined;

  render() {
    const createBar = this.createMode ? html`
      <div class="create-card">
        <div class="create-head">
          <strong>✏️ Create Mode</strong>
          <span class="hint">Auto naming</span>
        </div>
        <label class="subtle" style="display:block;margin-bottom:4px;">New name pattern</label>
        <input class="create-input" .value=${this.createPattern}
          @input=${(e: any) => this.dispatchEvent(new CustomEvent('update-create-pattern', { detail: e.target.value, bubbles: true, composed: true }))}>
        <div class="hint" style="margin-top:6px;">Use &lt;auto_inc&gt; for the running index, for example <strong>frame_&lt;auto_inc&gt;</strong>.</div>
      </div>` : nothing;

    if (this.selectedNames.length === 0) {
      return html`
        <div class="panel">
          ${createBar}
          <div class="empty-card">
            <div class="empty-icon">🧩</div>
            <h3 class="section-title">Frame Properties</h3>
            <div>No frame selected</div>
            <div class="subtle">Select a frame on the canvas or in the outline to inspect and edit it.</div>
          </div>
        </div>
      `;
    }
    if (this.selectedNames.length > 1) {
      return html`
        <div class="panel">
          ${createBar}
          <h3 class="section-title">Frame Properties</h3>
          ${this.renderPreviewCard()}
          <div class="multi-card">
            <div class="card-head">
              <strong>🧱 Multi Selection</strong>
              <span class="subtle">${this.selectedNames.length} frames</span>
            </div>
            <div class="subtle">Only values you enter will be applied to all selected frames.</div>
            <form @submit=${this.applyChanges}>
              <div class="field-grid">
                <div class="field">
                  <label for="x">↔️ X</label>
                  <input id="x" type="number" .value=${this._commonValue('x') || ''}>
                </div>
                <div class="field">
                  <label for="y">↕️ Y</label>
                  <input id="y" type="number" .value=${this._commonValue('y') || ''}>
                </div>
                <div class="field">
                  <label for="w">📏 Width</label>
                  <input id="w" type="number" .value=${this._commonValue('w') || ''}>
                </div>
                <div class="field">
                  <label for="h">📐 Height</label>
                  <input id="h" type="number" .value=${this._commonValue('h') || ''}>
                </div>
              </div>
              <div class="actions">
                <button class="primary-button" type="submit">✨ Apply To Selection</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }
    // single selection
    if (!this.frame) {
      return html`
        <div class="panel">
          ${createBar}
          <div class="empty-card">
            <div class="empty-icon">🧩</div>
            <h3 class="section-title">Frame Properties</h3>
            <div>No frame data available</div>
          </div>
        </div>
      `;
    }
    const f = this.frame.frame;
    return html`
      <div class="panel">
        ${createBar}
        <h3 class="section-title">Frame Properties</h3>
        ${this.renderPreviewCard()}
        <div class="form-card">
          <div class="card-head">
            <strong>🧾 Values</strong>
            <span class="subtle">Edit and apply</span>
          </div>
          <form @submit=${this.applyChanges}>
            <div class="field-grid">
              <div class="field full">
                <label for="name">🏷️ Name</label>
                <input id="name" .value=${this.frame.name || ''}>
              </div>
              <div class="field">
                <label for="x">↔️ X</label>
                <input id="x" type="number" .value=${f.x}>
              </div>
              <div class="field">
                <label for="y">↕️ Y</label>
                <input id="y" type="number" .value=${f.y}>
              </div>
              <div class="field">
                <label for="w">📏 Width</label>
                <input id="w" type="number" .value=${f.w}>
              </div>
              <div class="field">
                <label for="h">📐 Height</label>
                <input id="h" type="number" .value=${f.h}>
              </div>
            </div>
            <div class="actions">
              <button class="primary-button" type="submit">💾 Apply Changes</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  private renderPreviewCard() {
    const previewFrame = this.getCurrentPreviewFrame();
    const list = this.getAnimationFrames();
    const speed = parseFloat(this._animationSpeed) || 1;
    return html`
      <div class="preview-card">
        <div class="card-head">
          <strong>🖼️ Preview</strong>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="subtle">${previewFrame?.name || this.frame?.name || 'Unnamed frame'}</span>
            <button @click=${() => this.toggleAnimationMode()}>
              ${this._animationMode ? 'Animation: On' : 'Animation: Off'}
            </button>
          </div>
        </div>
        <div class="preview-stage">
          <canvas id="previewCanvas" class="preview-canvas" width="160" height="160"></canvas>
        </div>
        <div class="preview-stats">
          ${previewFrame ? html`
            <span class="stat-chip">📍 ${previewFrame.frame.x}, ${previewFrame.frame.y}</span>
            <span class="stat-chip">📐 ${previewFrame.frame.w} × ${previewFrame.frame.h}</span>
          ` : nothing}
          ${this.imageWidth && this.imageHeight ? html`<span class="stat-chip">🗂️ ${this.imageWidth} × ${this.imageHeight}</span>` : nothing}
        </div>

        ${this._animationMode ? html`
          <div style="display:grid;gap:8px;">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <label class="subtle">Frames:</label>
              <select .value=${this._animationSource} @change=${(e: any) => this.onAnimationSourceChange(e.target.value)}>
                <option value="selected">Current Selected Frames</option>
                <option value="pattern">By Name Pattern</option>
              </select>
              ${this._animationSource === 'pattern' ? html`
                <input
                  style="min-width:160px;"
                  placeholder="Pattern: run_*"
                  .value=${this._animationPattern}
                  @input=${(e: any) => this.onAnimationPatternChange(e.target.value)}
                >
              ` : nothing}
              <span class="subtle">${list.length} frame(s)</span>
            </div>

            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;border-top:1px solid var(--vscode-editorWidget-border);padding-top:8px;">
              <button @click=${() => this.togglePlayPause()} ?disabled=${list.length <= 1}>${this._animationPlaying ? '⏸ Pause' : '▶ Play'}</button>
              <button @click=${() => this.stopAnimation()}>⏹ Stop</button>
              <label class="subtle">Speed</label>
              <select .value=${this._animationSpeed} @change=${(e: any) => this.onSpeedChange(e.target.value)}>
                <option value="0.25">0.25x</option>
                <option value="0.5">0.5x</option>
                <option value="1">1x</option>
                <option value="1.5">1.5x</option>
                <option value="2">2x</option>
                <option value="3">3x</option>
              </select>
              <input
                style="flex:1 1 auto;min-width:120px;"
                type="range"
                min="0"
                .max=${String(Math.max(0, list.length - 1))}
                .value=${String(Math.min(this._animationFrameIndex, Math.max(0, list.length - 1)))}
                @input=${(e: any) => this.onSliderChange(parseInt(e.target.value, 10) || 0)}
              >
              <span class="subtle">${Math.min(this._animationFrameIndex + 1, Math.max(1, list.length))}/${Math.max(1, list.length)}</span>
              <span class="subtle">${speed.toFixed(speed % 1 === 0 ? 0 : 2)}x</span>
            </div>
          </div>
        ` : nothing}
      </div>
    `;
  }

  applyChanges(ev: Event) {
    ev.preventDefault();
    if (this.selectedNames.length === 0) { return; }
    if (this.selectedNames.length > 1) {
      // multi-edit
      const xEl = this.shadowRoot!.getElementById('x') as HTMLInputElement;
      const yEl = this.shadowRoot!.getElementById('y') as HTMLInputElement;
      const wEl = this.shadowRoot!.getElementById('w') as HTMLInputElement;
      const hEl = this.shadowRoot!.getElementById('h') as HTMLInputElement;
      const updates = [];
      for (const name of this.selectedNames) {
        const fr = this.frames?.[name]?.frame;
        if (fr) {
          const newFrame = { ...fr };
          if (xEl.value !== '') { newFrame.x = parseInt(xEl.value) || fr.x; }
          if (yEl.value !== '') { newFrame.y = parseInt(yEl.value) || fr.y; }
          if (wEl.value !== '') { newFrame.w = parseInt(wEl.value) || fr.w; }
          if (hEl.value !== '') { newFrame.h = parseInt(hEl.value) || fr.h; }
          updates.push({ oldName: name, name, frame: newFrame });
        }
      }
      for (const update of updates) {
        this.dispatchEvent(new CustomEvent('apply-frame', { detail: update }));
      }
    } else {
      // single edit
      const nameEl = this.shadowRoot!.getElementById('name') as HTMLInputElement;
      const xEl = this.shadowRoot!.getElementById('x') as HTMLInputElement;
      const yEl = this.shadowRoot!.getElementById('y') as HTMLInputElement;
      const wEl = this.shadowRoot!.getElementById('w') as HTMLInputElement;
      const hEl = this.shadowRoot!.getElementById('h') as HTMLInputElement;
      const newData = {
        oldName: this.frame?.name,
        name: nameEl.value,
        frame: { x: parseInt(xEl.value)||0, y: parseInt(yEl.value)||0, w: parseInt(wEl.value)||1, h: parseInt(hEl.value)||1 }
      };
      this.dispatchEvent(new CustomEvent('apply-frame', { detail: newData }));
    }
  }

  // Called by parent to focus the name input for quick rename
  public focusName() {
    const nameEl = this.shadowRoot!.getElementById('name') as HTMLInputElement | null;
    if (nameEl) {
      nameEl.focus();
      nameEl.select();
      return true;
    }
    // if not rendered yet, request focus after update
    this._focusRequested = true;
    this.requestUpdate();
    return false;
  }

  protected updated() {
    if (this._focusRequested) {
      this._focusRequested = false;
      const nameEl = this.shadowRoot!.getElementById('name') as HTMLInputElement | null;
      if (nameEl) { nameEl.focus(); nameEl.select(); }
    }
    this.drawPreview();
    this.syncAnimationPlayback();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.clearAnimationTimer();
  }

  private _commonValue(prop: string): number | null {
    if (!this.selectedNames.length) { return null; }
    const frames = this.selectedNames.map(name => this.frames?.[name]?.frame).filter(f => f);
    if (!frames.length) { return null; }
    const first = frames[0][prop];
    return frames.every(f => f[prop] === first) ? first : null;
  }

  private async drawPreview() {
    const canvas = this.shadowRoot?.getElementById('previewCanvas') as HTMLCanvasElement | null;
    const previewFrame = this.getCurrentPreviewFrame();
    const frame = previewFrame?.frame;
    if (!canvas || !frame) { return; }

    const ctx = canvas.getContext('2d');
    if (!ctx) { return; }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(127,127,127,0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (!this.imageUri) {
      this.drawPreviewFallback(ctx, canvas, frame);
      return;
    }

    try {
      const img = await this.getPreviewImage();
      if (!img || !img.naturalWidth || !img.naturalHeight) {
        this.drawPreviewFallback(ctx, canvas, frame);
        return;
      }

      const srcX = Math.max(0, Math.floor(frame.x || 0));
      const srcY = Math.max(0, Math.floor(frame.y || 0));
      const srcW = Math.max(1, Math.min(Math.floor(frame.w || 1), img.naturalWidth - srcX));
      const srcH = Math.max(1, Math.min(Math.floor(frame.h || 1), img.naturalHeight - srcY));
      const scale = Math.min((canvas.width - 16) / srcW, (canvas.height - 16) / srcH);
      const drawW = Math.max(1, Math.floor(srcW * scale));
      const drawH = Math.max(1, Math.floor(srcH * scale));
      const dx = Math.floor((canvas.width - drawW) / 2);
      const dy = Math.floor((canvas.height - drawH) / 2);

      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, srcX, srcY, srcW, srcH, dx, dy, drawW, drawH);
      ctx.strokeStyle = 'rgba(255,255,255,0.4)';
      ctx.strokeRect(dx + 0.5, dy + 0.5, drawW - 1, drawH - 1);

      if (this._animationMode) {
        ctx.fillStyle = 'rgba(0,0,0,0.5)';
        ctx.fillRect(4, 4, Math.min(canvas.width - 8, 92), 20);
        ctx.fillStyle = '#ffffff';
        ctx.font = '11px sans-serif';
        const frames = this.getAnimationFrames();
        const total = Math.max(1, frames.length);
        const idx = Math.min(this._animationFrameIndex + 1, total);
        ctx.fillText(`${previewFrame.name} (${idx}/${total})`, 8, 18);
      }
    } catch {
      this.drawPreviewFallback(ctx, canvas, frame);
    }
  }

  private getCurrentPreviewFrame(): { name: string; frame: any } | null {
    if (this._animationMode) {
      const list = this.getAnimationFrames();
      if (!list.length) {
        return this.frame?.name && this.frame?.frame ? { name: this.frame.name, frame: this.frame.frame } : null;
      }
      const idx = Math.max(0, Math.min(this._animationFrameIndex, list.length - 1));
      return list[idx];
    }
    if (this.frame?.name && this.frame?.frame) {
      return { name: this.frame.name, frame: this.frame.frame };
    }
    return null;
  }

  private getAnimationFrames(): Array<{ name: string; frame: any }> {
    const allEntries = Object.entries(this.frames || {}).map(([name, value]) => ({
      name,
      frame: (value as any)?.frame,
      hidden: !!(value as any)?.hidden,
      locked: !!(value as any)?.locked,
    })).filter(item => !!item.frame && !item.hidden);

    let selected: Array<{ name: string; frame: any }>;
    if (this._animationSource === 'selected') {
      const selectedSet = new Set(this.selectedNames || []);
      selected = allEntries
        .filter(item => selectedSet.has(item.name))
        .map(item => ({ name: item.name, frame: item.frame }));
      if (!selected.length && this.frame?.name && this.frame?.frame) {
        selected = [{ name: this.frame.name, frame: this.frame.frame }];
      }
    } else {
      const regex = this.createPatternRegex(this._animationPattern.trim());
      selected = allEntries
        .filter(item => regex.test(item.name))
        .map(item => ({ name: item.name, frame: item.frame }));
    }

    selected.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }));
    return selected;
  }

  private createPatternRegex(pattern: string): RegExp {
    if (!pattern) {
      return /.*/;
    }
    const escaped = pattern
      .replace(/[.+^${}()|[\]\\]/g, '\\$&')
      .replace(/\*/g, '.*')
      .replace(/\?/g, '.');
    return new RegExp(`^${escaped}$`, 'i');
  }

  private toggleAnimationMode() {
    this._animationMode = !this._animationMode;
    if (!this._animationMode) {
      this.stopAnimation();
    } else {
      this._animationFrameIndex = 0;
      this.syncAnimationPlayback();
    }
    this.requestUpdate();
  }

  private onAnimationSourceChange(source: 'selected' | 'pattern') {
    this._animationSource = source;
    this._animationFrameIndex = 0;
    this.syncAnimationPlayback();
    this.requestUpdate();
  }

  private onAnimationPatternChange(pattern: string) {
    this._animationPattern = pattern;
    this._animationFrameIndex = 0;
    this.syncAnimationPlayback();
    this.requestUpdate();
  }

  private togglePlayPause() {
    if (this.getAnimationFrames().length <= 1) {
      this._animationPlaying = false;
      this.clearAnimationTimer();
      this.requestUpdate();
      return;
    }
    this._animationPlaying = !this._animationPlaying;
    this.syncAnimationPlayback();
    this.requestUpdate();
  }

  private stopAnimation() {
    this._animationPlaying = false;
    this._animationFrameIndex = 0;
    this.clearAnimationTimer();
    this.requestUpdate();
  }

  private onSpeedChange(speed: string) {
    this._animationSpeed = speed;
    this.syncAnimationPlayback();
    this.requestUpdate();
  }

  private onSliderChange(index: number) {
    this._animationFrameIndex = index;
    this.requestUpdate();
  }

  private syncAnimationPlayback() {
    const frameCount = this.getAnimationFrames().length;
    if (!this._animationMode || !this._animationPlaying || frameCount <= 1) {
      this.clearAnimationTimer();
      this._animationFrameIndex = Math.max(0, Math.min(this._animationFrameIndex, Math.max(0, frameCount - 1)));
      return;
    }

    const speed = Math.max(0.1, parseFloat(this._animationSpeed) || 1);
    const baseFps = 8;
    const intervalMs = Math.max(16, Math.floor(1000 / (baseFps * speed)));

    const activeInterval = (this as any)._animationTimerInterval;
    if (this._animationTimer !== undefined && activeInterval === intervalMs) {
      return;
    }

    this.clearAnimationTimer();
    (this as any)._animationTimerInterval = intervalMs;
    this._animationTimer = window.setInterval(() => {
      const list = this.getAnimationFrames();
      if (!this._animationPlaying || list.length <= 1) {
        this.clearAnimationTimer();
        return;
      }
      this._animationFrameIndex = (this._animationFrameIndex + 1) % list.length;
      this.requestUpdate();
    }, intervalMs);
  }

  private clearAnimationTimer() {
    if (this._animationTimer !== undefined) {
      clearInterval(this._animationTimer);
      this._animationTimer = undefined;
    }
  }

  private drawPreviewFallback(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, frame: any) {
    const srcW = Math.max(1, Number(frame.w) || 1);
    const srcH = Math.max(1, Number(frame.h) || 1);
    const scale = Math.min((canvas.width - 24) / srcW, (canvas.height - 24) / srcH);
    const drawW = Math.max(1, Math.floor(srcW * scale));
    const drawH = Math.max(1, Math.floor(srcH * scale));
    const dx = Math.floor((canvas.width - drawW) / 2);
    const dy = Math.floor((canvas.height - drawH) / 2);
    ctx.fillStyle = 'rgba(0,122,204,0.16)';
    ctx.fillRect(dx, dy, drawW, drawH);
    ctx.strokeStyle = '#007acc';
    ctx.lineWidth = 2;
    ctx.strokeRect(dx + 0.5, dy + 0.5, drawW - 1, drawH - 1);
  }

  private async getPreviewImage(): Promise<HTMLImageElement | null> {
    if (!this.imageUri) { return null; }
    if (this._previewImage && this._previewImageSrc === this.imageUri) {
      return this._previewImage;
    }

    const img = new Image();
    img.src = this.imageUri;
    await new Promise(resolve => {
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
    });
    this._previewImage = img;
    this._previewImageSrc = this.imageUri;
    return img;
  }
}

customElements.define('properties-panel', PropertiesPanel);
