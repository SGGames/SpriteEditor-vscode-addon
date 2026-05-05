import { LitElement, html, css } from 'lit';

export class ImageTools extends LitElement {
  static properties = {
    imageUri: { type: String },
    imageName: { type: String },
    imageWidth: { type: Number },
    imageHeight: { type: Number }
  };
  static styles = css`
    :host {
      display: block;
      padding: 12px;
      border-top: 1px solid var(--vscode-editorWidget-border);
      box-sizing: border-box;
    }
    .panel {
      display: grid;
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
    .card {
      border: 1px solid var(--vscode-editorWidget-border);
      border-radius: 8px;
      background: color-mix(in srgb, var(--vscode-editor-background) 92%, white 8%);
      padding: 12px;
      display: grid;
      gap: 10px;
    }
    .card-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .card-head strong {
      font-size: 14px;
    }
    .subtle {
      font-size: 12px;
      color: var(--vscode-descriptionForeground);
    }
    .image-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .chip {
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
    .tool-group {
      display: grid;
      gap: 8px;
    }
    .tool-group label {
      font-size: 12px;
      font-weight: 600;
      color: var(--vscode-descriptionForeground);
    }
    .button-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }
    .button-grid.wide {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    button {
      min-height: 36px;
      padding: 8px 10px;
      border: 1px solid var(--vscode-editorWidget-border);
      border-radius: 8px;
      background: var(--vscode-editor-background);
      color: var(--vscode-foreground);
      cursor: pointer;
      font-weight: 600;
      text-align: left;
    }
    button:hover {
      background: color-mix(in srgb, var(--vscode-button-hoverBackground) 70%, transparent 30%);
    }
  `;

  imageUri?: string;
  imageName?: string;
  imageWidth?: number;
  imageHeight?: number;

  render() {
    return html`
      <div class="panel">
        <h3 class="section-title">Image Tools</h3>
        <div class="card">
          <div class="card-head">
            <strong>🖼️ Source Image</strong>
            <span class="subtle">${this.imageName || 'No image'}</span>
          </div>
          <div class="image-meta">
            ${this.imageName ? html`<span class="chip">📄 ${this.imageName}</span>` : html`<span class="chip">📄 Unnamed</span>`}
            ${(this.imageWidth && this.imageHeight) ? html`<span class="chip">📐 ${this.imageWidth} × ${this.imageHeight}</span>` : html`<span class="chip">📐 Unknown size</span>`}
          </div>
        </div>
        <div class="card">
          <div class="tool-group">
            <label>🔄 Convert Format</label>
            <div class="button-grid wide">
              <button @click=${() => this._convert('png')}>🟦 PNG</button>
              <button @click=${() => this._convert('jpg')}>🟨 JPG</button>
              <button @click=${() => this._convert('webp')}>🌐 WebP</button>
            </div>
          </div>
          <div class="tool-group">
            <label>📏 Smart Resize</label>
            <div class="button-grid wide">
              <button @click=${() => this._resizePreset(0.25)}>¼ 25%</button>
              <button @click=${() => this._resizePreset(0.5)}>½ 50%</button>
              <button @click=${() => this._resizePreset(0.75)}>¾ 75%</button>
            </div>
            <div class="button-grid">
              <button @click=${() => this._openCustomResize()}>🎯 Custom Resize...</button>
            </div>
          </div>
          <div class="tool-group">
            <label>🧪 Edit</label>
            <div class="button-grid">
              <button @click=${() => this._openEditor()}>✂️ Open Editor</button>
              <button @click=${() => this._openChromaKey()}>🟩 Chroma Key...</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private _post(msg: any) {
    // acquireVsCodeApi is in the page global
    (window as any).acquireVsCodeApi().postMessage(msg);
  }

  private _convert(fmt: string) {
    this._post({ type: 'convertImage', format: fmt, uri: this.imageUri, name: this.imageName });
  }

  private _resizePreset(factor: number) {
    this._post({ type: 'smartResize', factor });
  }

  private _openCustomResize() {
    const inp = prompt('Enter width x height, or max dimension (e.g. 800x600 or max:1024). Leave blank to cancel.');
    if (!inp) { return; }
    this._post({ type: 'smartResizeCustom', spec: inp });
  }

  private _openEditor() {
    window.dispatchEvent(new CustomEvent('open-image-editor', { detail: { uri: this.imageUri, name: this.imageName } }));
  }

  private _openChromaKey() {
    window.dispatchEvent(new CustomEvent('open-chroma-key'));
  }
}

customElements.define('image-tools', ImageTools);
