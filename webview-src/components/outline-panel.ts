// The webview runs as an ES module in the browser context. The IDE's TS
// server may still treat the workspace as CommonJS which yields TS1479.
// Suppress the editor-only diagnostic here; the webview build uses
// `tsconfig.webview.json` (ESNext) and compiles correctly.
// @ts-ignore
import { LitElement, html, css } from 'lit';

export class OutlinePanel extends LitElement {
  static properties = {
    frames: { type: Object },
    selectedName: { type: String },
    hoveredName: { type: String },
    selectedNames: { type: Array },
    searchText: { type: String },
  } as any;
  selectedName?: string | null = null;
  hoveredName?: string | null = null;
  selectedNames: string[] = [];
  // inline rename state
  renamingName?: string | null = null;
  renamingValue?: string | null = null;
  searchText: string = '';
  // index for keyboard navigation
  selectedIndex: number = -1;
  static styles = css`
    :host {
      display: block;
      height: 100%;
      min-height: 0;
      overflow: hidden;
      box-sizing: border-box;
    }
    .panel {
      height: 100%;
      min-height: 0;
      display: flex;
      flex-direction: column;
      padding: 8px;
      box-sizing: border-box;
      gap: 8px;
    }
    .panel-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex: 0 0 auto;
    }
    .panel-title {
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.02em;
      text-transform: uppercase;
      color: var(--vscode-descriptionForeground);
    }
    .count-chip {
      display: inline-flex;
      align-items: center;
      padding: 4px 8px;
      border-radius: 999px;
      border: 1px solid var(--vscode-editorWidget-border);
      background: var(--vscode-badge-background, rgba(127,127,127,0.12));
      color: var(--vscode-badge-foreground, var(--vscode-foreground));
      font-size: 11px;
    }
    .list {
      list-style: none;
      padding: 0;
      margin: 0;
      flex: 1 1 auto;
      min-height: 0;
      overflow: auto;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    li {
      padding: 3px 6px;
      cursor: pointer;
      border-radius: 6px;
      border: 1px solid transparent;
      background: transparent;
    }
    li.selected {
      background: rgba(0,122,204,0.12);
      border-color: rgba(0,122,204,0.22);
    }
    li.hover { background: rgba(255,170,0,0.08); }
    li.locked { opacity: 0.7; }
    li.hidden { opacity: 0.45; }
    .row {
      display: flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
    }
    .name {
      min-width: 0;
      flex: 1 1 auto;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 12px;
    }
    .actions {
      margin-left: auto;
      display: inline-flex;
      align-items: center;
      justify-content: flex-end;
      gap: 4px;
      flex: 0 0 auto;
    }
    .icon-button {
      width: 20px;
      height: 20px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: 5px;
      border: 1px solid transparent;
      background: transparent;
      color: inherit;
      cursor: pointer;
      padding: 0;
      flex: 0 0 auto;
    }
    .icon-button:hover {
      background: rgba(127,127,127,0.14);
      border-color: var(--vscode-editorWidget-border);
    }
    .rename-input {
      width: 100%;
      min-width: 0;
      box-sizing: border-box;
      border: 1px solid var(--vscode-input-border, var(--vscode-editorWidget-border));
      background: var(--vscode-input-background);
      color: var(--vscode-input-foreground);
      border-radius: 6px;
      padding: 4px 6px;
      min-height: 24px;
      font-size: 12px;
    }
  `;

  frames: any = {};

  render() {
    const allNames = Object.keys(this.frames || {});
    const filteredNames = this.searchText
      ? allNames.filter(name => name.toLowerCase().includes(this.searchText.toLowerCase()))
      : allNames;
    return html`
      <div class="panel" tabindex="0" @keydown=${this.onKeyDown} @focus=${()=>this.onFocus()}>
        <div class="panel-top">
          <div class="panel-title">Frames</div>
          <div class="count-chip">${filteredNames.length}</div>
        </div>
        <ul class="list">
          ${filteredNames.map((name, idx) => html`
            <li
              class="${this.selectedNames.includes(name) ? 'selected' : (name===this.hoveredName ? 'hover' : '')} ${this.frames?.[name]?.locked ? 'locked' : ''} ${this.frames?.[name]?.hidden ? 'hidden' : ''}"
              @click=${(e:any) => this.onClick(name, e)}
              @dblclick=${() => this.onDblClick(name)}
              title="${this._frameTitle(name)}"
              data-index="${idx}"
            >
              <div class="row">
                <div class="name">
                  ${this.renamingName === name
                    ? html`<input class="rename-input" id="rename" .value=${this.renamingValue||name} @keydown=${(ev:any)=>this.onRenameKey(ev,name)} @blur=${()=>this.commitRename(name)} />`
                    : this._trimName(name)}
                </div>
                <div class="actions">
                  ${this.frames?.[name]?.hidden
                    ? html`<button class="icon-button" title="Show frame" @click=${(e:any)=>{ e.stopPropagation(); this.dispatchEvent(new CustomEvent('toggle-visibility',{detail:name})); }}>👁‍🗨</button>`
                    : html`<button class="icon-button" title="Hide frame" @click=${(e:any)=>{ e.stopPropagation(); this.dispatchEvent(new CustomEvent('toggle-visibility',{detail:name})); }}>👁</button>`}
                  ${this.frames?.[name]?.locked
                    ? html`<button class="icon-button" title="Unlock frame" @click=${(e:any)=>{ e.stopPropagation(); this.dispatchEvent(new CustomEvent('toggle-lock',{detail:name})); }}>🔓</button>`
                    : html`<button class="icon-button" title="Lock frame" @click=${(e:any)=>{ e.stopPropagation(); this.dispatchEvent(new CustomEvent('toggle-lock',{detail:name})); }}>🔒</button>`}
                </div>
              </div>
            </li>
          `)}
        </ul>
      </div>
    `;
  }

  private _frameTitle(name: string) {
    try {
      const f = this.frames?.[name]?.frame;
      if (f) { return `${name} — ${f.w}x${f.h} @ ${f.x},${f.y}`; }
    } catch (e) {}
    return name;
  }

  private _trimName(name: string) {
    if (!name) { return ''; }
    return name.length > 80 ? `${name.slice(0, 77)}...` : name;
  }

  onClick(name:string, e:any) {
    // update selectedIndex for keyboard navigation
    const idx = Number(e.currentTarget?.dataset?.index ?? -1);
    if (!isNaN(idx)) { this.selectedIndex = idx; }
    this.dispatchEvent(new CustomEvent('select-frame', { detail: { name, ctrl: e.ctrlKey || e.metaKey, shift: e.shiftKey } }));
  }

  onDblClick(name:string) {
    // start inline rename
    this.renamingName = name;
    this.renamingValue = name;
    this.requestUpdate();
    // after render, focus input
    setTimeout(()=>{
      const el = this.shadowRoot?.getElementById('rename') as HTMLInputElement | null;
      if (el) { el.focus(); el.select(); }
    }, 50);
  }

  onRenameKey(ev: KeyboardEvent, oldName: string) {
    if (ev.key === 'Enter') { this.commitRename(oldName); }
    else if (ev.key === 'Escape') { this.cancelRename(); }
  }

  commitRename(oldName: string) {
    const input = this.shadowRoot?.getElementById('rename') as HTMLInputElement | null;
    if (!input) { this.renamingName = null; this.renamingValue = null; this.requestUpdate(); return; }
    const newName = input.value.trim();
    this.renamingName = null;
    this.renamingValue = null;
    if (newName && newName !== oldName) {
      this.dispatchEvent(new CustomEvent('rename-frame', { detail: { oldName, newName } }));
    }
    this.requestUpdate();
  }

  cancelRename() {
    this.renamingName = null;
    this.renamingValue = null;
    this.requestUpdate();
  }

  onFocus() {
    // ensure selectedIndex tracks selectedName
    const names = Object.keys(this.frames || {});
    if (this.selectedName) {
      const idx = names.indexOf(this.selectedName);
      this.selectedIndex = idx;
    } else if (names.length) {
      this.selectedIndex = 0;
    }
  }

  onKeyDown(ev: KeyboardEvent) {
    const allNames = Object.keys(this.frames || {});
    const names = this.searchText
      ? allNames.filter(name => name.toLowerCase().includes(this.searchText.toLowerCase()))
      : allNames;
    if (!names.length) { return; }
    if (ev.key === 'ArrowDown') {
      ev.preventDefault();
      this.selectedIndex = Math.min(names.length-1, this.selectedIndex+1);
      const name = names[this.selectedIndex];
      this.dispatchEvent(new CustomEvent('select-frame', { detail: name }));
      this.requestUpdate();
    } else if (ev.key === 'ArrowUp') {
      ev.preventDefault();
      this.selectedIndex = Math.max(0, this.selectedIndex-1);
      const name = names[this.selectedIndex];
      this.dispatchEvent(new CustomEvent('select-frame', { detail: name }));
      this.requestUpdate();
    } else if (ev.key === 'Enter') {
      const name = names[this.selectedIndex];
      this.dispatchEvent(new CustomEvent('select-frame', { detail: name }));
    } else if (ev.key === 'Delete') {
      const name = names[this.selectedIndex];
      this.dispatchEvent(new CustomEvent('delete-frame', { detail: name }));
    } else if (ev.key === 'F2') {
      const name = names[this.selectedIndex];
      this.renamingName = name;
      this.renamingValue = name;
      this.requestUpdate();
      setTimeout(()=>{ const el = this.shadowRoot?.getElementById('rename') as HTMLInputElement | null; if (el) { el.focus(); el.select(); } },50);
    }
  }
}

customElements.define('outline-panel', OutlinePanel);
