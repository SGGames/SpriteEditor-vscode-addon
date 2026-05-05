import { LitElement, html, css } from 'lit';

export class SpriteCanvas extends LitElement {
  static properties = {
    data: { type: Object },
    imageUri: { type: String },
    selectedName: { type: String },
    selectedNames: { type: Array },
    rectangleSelectEnabled: { type: Boolean },
    createMode: { type: Boolean },
    transformMode: { type: Boolean },
    showGrid: { type: Boolean },
    showGuideline: { type: Boolean },
    gridSize: { type: Number },
    backgroundColor: { type: String },
    guidelineToolMode: { type: Boolean },
    guidelineAddMode: { type: String },
    clearGuidelinesNonce: { type: Number }
  };
  static styles = css`
    :host { display:block; flex:1; }
    .viewport {
      width:100%;
      height:100%;
      overflow:auto;
      background-color: var(--vscode-editor-background);
      /* subtle grid */
      background-image: linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px);
      background-size: 20px 20px, 20px 20px;
    }
    canvas { display:block; background: transparent; }
  `;

  data: any = null;
  imageUri?: string;
  selectedName?: string | null = null;
  selectedNames: string[] = [];
  rectangleSelectEnabled: boolean = false;
  createMode: boolean = false;
  transformMode: boolean = false;
  showGrid: boolean = true;
  showGuideline: boolean = false;
  gridSize: number = 20;
  backgroundColor: string = '#1e1e1e';
  guidelineToolMode: boolean = false;
  guidelineAddMode: 'x' | 'y' | 'both' = 'both';
  clearGuidelinesNonce: number = 0;
  private lastClearGuidelinesNonce: number = 0;
  private vGuides: number[] = [];
  private hGuides: number[] = [];
  mouseX: number = 0;
  mouseY: number = 0;
  private dragStart: { x: number, y: number } | null = null;
  private isDragging: boolean = false;
  private dragMode: 'select' | 'move' | 'resize' | 'create' | 'rotate' = 'select';
  private createRectPreview: { x: number, y: number, w: number, h: number } | null = null;
  private resizeHandle: string | null = null;
  private rotationCenter: { x: number; y: number } | null = null;
  private rotateStartAngle: number = 0;
  hoveredName?: string | null = null;
  private canvas?: HTMLCanvasElement;
  private ctx?: CanvasRenderingContext2D | null;
  private img: HTMLImageElement | null = null;
  // for group transforms
  private groupBoxInitial: { left: number, top: number, right: number, bottom: number } | null = null;
  private initialFramesSnapshot: { [name: string]: any } = {};
  private changedFrames: Set<string> = new Set();

  render() {
    const gs = Math.max(4, this.gridSize || 20);
    const bg = this.backgroundColor || '#1e1e1e';
    const style = this.showGrid
      ? `background-color:${bg};background-image:linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px);background-size:${gs}px ${gs}px, ${gs}px ${gs}px;`
      : `background-color:${bg};background-image:none;`;
    return html`<div class="viewport" style="${style}"><canvas id="cv"></canvas></div>`;
  }

  firstUpdated() {
    this.canvas = this.shadowRoot!.getElementById('cv') as HTMLCanvasElement;
    this.ctx = this.canvas.getContext('2d');
    this.canvas.addEventListener('mousedown', this.onMouseDown.bind(this));
    this.canvas.addEventListener('mousemove', this.onMouseMove.bind(this));
    this.canvas.addEventListener('mouseup', this.onMouseUp.bind(this));
    this.canvas.addEventListener('mouseleave', this.onMouseLeave.bind(this));
    this.canvas.addEventListener('contextmenu', (ev: MouseEvent) => {
      if (this.guidelineToolMode) { ev.preventDefault(); }
    });
    this.draw();
  }

  async draw() {
    if (!this.canvas || !this.ctx) { return; }
    const c = this.canvas;
    // size canvas to image/document size if available, otherwise fit host
    const docW = this.img?.naturalWidth || this.data?.meta?.size?.w || this.clientWidth;
    const docH = this.img?.naturalHeight || this.data?.meta?.size?.h || this.clientHeight;
    c.width = docW;
    c.height = docH;
    this.ctx.clearRect(0,0,c.width,c.height);
    if (this.imageUri) {
      if (!this.img) {
        this.img = new Image();
        this.img.src = this.imageUri as string;
        await new Promise(res => { this.img!.onload = res; this.img!.onerror = res; });
      }
      if (this.img) { this.ctx.drawImage(this.img,0,0); }
    }
    if (this.data && this.data.frames) {
      for (const [name, f] of Object.entries(this.data.frames)) {
        const meta = (f as any);
        // skip hidden frames
        if (meta.hidden) { continue; }
        const fr = meta.frame;
        if (meta.locked) {
          this.ctx.setLineDash([]);
          this.ctx.strokeStyle = '#888';
          this.ctx.lineWidth = 2;
        } else if (this.selectedNames.includes(name)) {
          this.ctx.setLineDash([]);
          this.ctx.strokeStyle = '#ff8800';
          this.ctx.lineWidth = 3;
        } else if (name === this.hoveredName) {
          this.ctx.setLineDash([6,4]);
          this.ctx.strokeStyle = '#ffaa00';
          this.ctx.lineWidth = 2;
        } else {
          this.ctx.setLineDash([]);
          this.ctx.strokeStyle = '#007acc';
          this.ctx.lineWidth = 2;
        }
        this.ctx.strokeRect(fr.x, fr.y, fr.w, fr.h);
      }
      // draw transform box / handles for selection
      if (this.selectedNames && this.selectedNames.length) {
        const bbox = this._computeSelectionBBox();
        if (bbox) {
          this.ctx.setLineDash([4,4]);
          this.ctx.strokeStyle = '#ff8800';
          this.ctx.lineWidth = 1.5;
          this.ctx.strokeRect(bbox.left, bbox.top, bbox.right - bbox.left, bbox.bottom - bbox.top);
          // draw handles
          const handles = this._handlesForBBox(bbox);
          for (const h of handles) {
            this.ctx.setLineDash([]);
            this.ctx.fillStyle = '#fff';
            this.ctx.strokeStyle = '#ff8800';
            this.ctx.lineWidth = 1;
            this.ctx.beginPath();
            this.ctx.rect(h.x - 6, h.y - 6, 12, 12);
            this.ctx.fill();
            this.ctx.stroke();
          }
          if (this.transformMode) {
            const rh = this._rotateHandleForBBox(bbox);
            this.ctx.beginPath();
            this.ctx.fillStyle = '#fff';
            this.ctx.strokeStyle = '#ff8800';
            this.ctx.lineWidth = 1.5;
            this.ctx.arc(rh.x, rh.y, 6, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.stroke();
            this.ctx.beginPath();
            this.ctx.moveTo((bbox.left + bbox.right) / 2, bbox.top);
            this.ctx.lineTo(rh.x, rh.y);
            this.ctx.strokeStyle = '#ff8800';
            this.ctx.stroke();
          }
        }
      }
      this.ctx.setLineDash([]);
    }
    // draw selection rectangle if dragging a selection
    if (this.isDragging && this.dragMode === 'select' && this.dragStart) {
      const sx = this.dragStart.x; const sy = this.dragStart.y;
      const ex = this.mouseX; const ey = this.mouseY;
      const minX = Math.min(sx, ex); const minY = Math.min(sy, ey);
      const w = Math.abs(ex - sx); const h = Math.abs(ey - sy);
      this.ctx.setLineDash([4,4]);
      this.ctx.strokeStyle = '#00aa00';
      this.ctx.lineWidth = 1.5;
      this.ctx.strokeRect(minX, minY, w, h);
    }
    // draw create mode preview rect
    if (this.createMode && this.createRectPreview) {
      const cr = this.createRectPreview;
      this.ctx.setLineDash([4, 4]);
      this.ctx.strokeStyle = '#00cc44';
      this.ctx.lineWidth = 2;
      this.ctx.fillStyle = 'rgba(0, 204, 68, 0.12)';
      this.ctx.fillRect(cr.x, cr.y, cr.w, cr.h);
      this.ctx.strokeRect(cr.x, cr.y, cr.w, cr.h);
      this.ctx.setLineDash([]);
    }
    if (this.showGuideline) {
      for (const gx of this.vGuides) {
        this.ctx.setLineDash([4, 4]);
        this.ctx.strokeStyle = 'rgba(0,255,255,0.45)';
        this.ctx.lineWidth = 1;
        this.ctx.beginPath();
        this.ctx.moveTo(gx, 0);
        this.ctx.lineTo(gx, c.height);
        this.ctx.stroke();
      }
      for (const gy of this.hGuides) {
        this.ctx.setLineDash([4, 4]);
        this.ctx.strokeStyle = 'rgba(0,255,255,0.45)';
        this.ctx.lineWidth = 1;
        this.ctx.beginPath();
        this.ctx.moveTo(0, gy);
        this.ctx.lineTo(c.width, gy);
        this.ctx.stroke();
      }
      this.ctx.setLineDash([4, 4]);
      this.ctx.strokeStyle = 'rgba(255,255,255,0.25)';
      this.ctx.lineWidth = 1;
      this.ctx.beginPath();
      this.ctx.moveTo(this.mouseX, 0);
      this.ctx.lineTo(this.mouseX, c.height);
      this.ctx.moveTo(0, this.mouseY);
      this.ctx.lineTo(c.width, this.mouseY);
      this.ctx.stroke();
      this.ctx.setLineDash([]);
    }
    // update cursor
    if (this.canvas) {
      if (this.createMode) { this.canvas.style.cursor = 'crosshair'; }
      else if (this.transformMode) { this.canvas.style.cursor = 'grab'; }
      else if (this.guidelineToolMode) { this.canvas.style.cursor = 'crosshair'; }
      else { this.canvas.style.cursor = ''; }
    }
  }

  onMouseMove(ev: MouseEvent) {
    if (!this.canvas) { return; }
  const rect = this.canvas!.getBoundingClientRect();
    const x = Math.round((ev.clientX - rect.left));
    const y = Math.round((ev.clientY - rect.top));
  this.mouseX = x; this.mouseY = y;
    if (this.dragStart && !this.isDragging) {
      const dx = Math.abs(x - this.dragStart.x);
      const dy = Math.abs(y - this.dragStart.y);
      if (dx > 3 || dy > 3) { this.isDragging = true; }
    }
    // Create mode: update preview rect while dragging
    if (this.dragMode === 'create' && this.isDragging && this.dragStart) {
      const sx = this.dragStart.x, sy = this.dragStart.y;
      this.createRectPreview = { x: Math.min(sx, x), y: Math.min(sy, y), w: Math.abs(x - sx), h: Math.abs(y - sy) };
      this.requestUpdate();
      return;
    }
    if (!this.data || !this.data.frames) { return; }
    if (this.isDragging && this.dragMode === 'select') {
      // Draw rectangle
      this.requestUpdate();
    } else if (this.rectangleSelectEnabled) {
      // When rectangle-select mode is enabled, do not perform hover or other per-frame interactions
      // and ignore move/resize handling — selection-only via rectangle drag is allowed.
      return;
    } else if (this.isDragging && this.dragMode === 'rotate') {
      if (!this.dragStart || !this.rotationCenter) { return; }
      const center = this.rotationCenter;
      const angle = Math.atan2(y - center.y, x - center.x);
      const delta = angle - this.rotateStartAngle;
      for (const name of this.selectedNames) {
        const orig = this.initialFramesSnapshot[name];
        if (!orig) { continue; }
        const pts = [
          { x: orig.x, y: orig.y },
          { x: orig.x + orig.w, y: orig.y },
          { x: orig.x + orig.w, y: orig.y + orig.h },
          { x: orig.x, y: orig.y + orig.h }
        ].map(p => this._rotatePoint(p, center, delta));
        const xs = pts.map(p => p.x);
        const ys = pts.map(p => p.y);
        const minX = Math.min(...xs);
        const maxX = Math.max(...xs);
        const minY = Math.min(...ys);
        const maxY = Math.max(...ys);
        const fr = this.data.frames[name].frame;
        fr.x = Math.round(minX);
        fr.y = Math.round(minY);
        fr.w = Math.max(1, Math.round(maxX - minX));
        fr.h = Math.max(1, Math.round(maxY - minY));
        this.changedFrames.add(name);
      }
      this.requestUpdate();
    } else if (this.isDragging && (this.dragMode === 'move' || this.dragMode === 'resize')) {
      // Update frame position/size based on initial snapshot for stable transforms
      if (!this.dragStart) { return; }
      const dx = x - this.dragStart.x;
      const dy = y - this.dragStart.y;
      if (this.selectedNames.length > 1) {
        // group move/resize
        if (this.dragMode === 'move') {
          for (const name of this.selectedNames) {
            const fr = this.data.frames[name].frame;
            const orig = this.initialFramesSnapshot[name];
            fr.x = orig.x + dx;
            fr.y = orig.y + dy;
            this.changedFrames.add(name);
          }
        } else if (this.dragMode === 'resize' && this.groupBoxInitial && this.resizeHandle) {
          const gb = this.groupBoxInitial;
          const startW = gb.right - gb.left;
          const startH = gb.bottom - gb.top;
          let scaleX = 1, scaleY = 1;
          switch (this.resizeHandle) {
            case 'nw':
              scaleX = (startW - dx) / startW; scaleY = (startH - dy) / startH; break;
            case 'n':
              scaleY = (startH - dy) / startH; break;
            case 'ne':
              scaleX = (startW + dx) / startW; scaleY = (startH - dy) / startH; break;
            case 'e':
              scaleX = (startW + dx) / startW; break;
            case 'se':
              scaleX = (startW + dx) / startW; scaleY = (startH + dy) / startH; break;
            case 's':
              scaleY = (startH + dy) / startH; break;
            case 'sw':
              scaleX = (startW - dx) / startW; scaleY = (startH + dy) / startH; break;
            case 'w':
              scaleX = (startW - dx) / startW; break;
          }
          // clamp scales
          if (!isFinite(scaleX) || scaleX <= 0) {
            scaleX = 0.01;
          }
          if (!isFinite(scaleY) || scaleY <= 0) {
            scaleY = 0.01;
          }
          const originX = gb.left;
          const originY = gb.top;
          for (const name of this.selectedNames) {
            const orig = this.initialFramesSnapshot[name];
            const relX = orig.x - originX;
            const relY = orig.y - originY;
            const newX = originX + relX * scaleX;
            const newY = originY + relY * scaleY;
            const newW = Math.max(1, Math.round(orig.w * scaleX));
            const newH = Math.max(1, Math.round(orig.h * scaleY));
            const fr = this.data.frames[name].frame;
            fr.x = Math.round(newX);
            fr.y = Math.round(newY);
            fr.w = newW;
            fr.h = newH;
            this.changedFrames.add(name);
          }
        }
      } else {
        const name = this.selectedNames[0];
        const fr = this.data.frames[name]?.frame;
        if (fr) {
          if (this.dragMode === 'move') {
            const orig = this.initialFramesSnapshot[name] || { x: fr.x, y: fr.y };
            fr.x = orig.x + dx;
            fr.y = orig.y + dy;
            this.changedFrames.add(name);
          } else if (this.dragMode === 'resize' && this.resizeHandle) {
            const orig = this.initialFramesSnapshot[name] || { x: fr.x, y: fr.y, w: fr.w, h: fr.h };
            switch (this.resizeHandle) {
              case 'nw': fr.x = orig.x + dx; fr.y = orig.y + dy; fr.w = orig.w - dx; fr.h = orig.h - dy; break;
              case 'n': fr.y = orig.y + dy; fr.h = orig.h - dy; break;
              case 'ne': fr.y = orig.y + dy; fr.w = orig.w + dx; fr.h = orig.h - dy; break;
              case 'e': fr.w = orig.w + dx; break;
              case 'se': fr.w = orig.w + dx; fr.h = orig.h + dy; break;
              case 's': fr.h = orig.h + dy; break;
              case 'sw': fr.x = orig.x + dx; fr.w = orig.w - dx; fr.h = orig.h + dy; break;
              case 'w': fr.x = orig.x + dx; fr.w = orig.w - dx; break;
            }
            if (fr.w < 1) {
              fr.w = 1;
            }
            if (fr.h < 1) {
              fr.h = 1;
            }
            this.changedFrames.add(name);
          }
        }
      }
      this.requestUpdate();
    } else {
      // Hover detection (disabled in rectangle-select or transform mode)
      if (this.rectangleSelectEnabled) {
        return;
      }
      if (this.transformMode) {
        return;
      }
      const names = Object.keys(this.data.frames || {});
      let found: string | null = null;
      // choose topmost non-locked, non-hidden frame
      for (let i = names.length - 1; i >= 0; i--) {
        const name = names[i];
        const meta = this.data.frames[name];
        if (!meta || meta.hidden) { continue; }
        if (meta.locked) { continue; }
        const fr = meta.frame;
        if (x >= fr.x && x <= fr.x + fr.w && y >= fr.y && y <= fr.y + fr.h) {
          found = name;
          break;
        }
      }
      if (found !== this.hoveredName) {
        this.hoveredName = found;
        this.dispatchEvent(new CustomEvent('hover-frame', { detail: found }));
        this.requestUpdate();
      }
    }
  }

  onMouseLeave() {
    // don't dispatch hover events when rectangle select is enabled
    if (this.rectangleSelectEnabled) {
      this.hoveredName = null;
      this.requestUpdate();
      return;
    }
    if (this.hoveredName) {
      this.hoveredName = null;
      this.dispatchEvent(new CustomEvent('hover-frame', { detail: null }));
      this.requestUpdate();
    }
  }

  onClick(ev: MouseEvent) {
    if (!this.canvas || !this.data || !this.data.frames) { return; }
    if (this.transformMode) { return; }
  const rect = this.canvas!.getBoundingClientRect();
    const x = Math.round((ev.clientX - rect.left));
    const y = Math.round((ev.clientY - rect.top));
    // find topmost non-hidden, non-locked frame containing point (last drawn)
    const names = Object.keys(this.data.frames || {});
    for (let i = names.length - 1; i >= 0; i--) {
      const name = names[i];
      const meta = this.data.frames[name];
      if (!meta || meta.hidden) { continue; }
      if (meta.locked) { continue; }
      const fr = meta.frame;
      if (x >= fr.x && x <= fr.x + fr.w && y >= fr.y && y <= fr.y + fr.h) {
        this.dispatchEvent(new CustomEvent('select-frame', { detail: { name, ctrl: ev.ctrlKey || ev.metaKey, shift: ev.shiftKey } }));
        return;
      }
    }
  }

  onMouseDown(ev: MouseEvent) {
    if (!this.canvas) { return; }
  const rect = this.canvas!.getBoundingClientRect();
    const x = Math.round((ev.clientX - rect.left));
    const y = Math.round((ev.clientY - rect.top));
    if (this.guidelineToolMode) {
      ev.preventDefault();
      if (ev.button === 2) {
        this.removeNearestGuide(x, y);
      } else if (ev.button === 0) {
        if (this.guidelineAddMode === 'x') {
          this.vGuides.push(x);
        } else if (this.guidelineAddMode === 'y') {
          this.hGuides.push(y);
        } else {
          // Both mode keeps Shift override for quick axis-specific placement.
          if (ev.shiftKey) { this.hGuides.push(y); }
          else { this.vGuides.push(x); }
        }
      }
      this.requestUpdate();
      return;
    }
    // In create mode, start drawing a new frame rect
    if (this.createMode) {
      this.dragStart = { x, y };
      this.isDragging = false;
      this.dragMode = 'create';
      this.createRectPreview = null;
      return;
    }
    if (!this.data || !this.data.frames) { return; }
    this.dragStart = { x, y };
    this.isDragging = false;
    if (this.transformMode) {
      const bbox = this._computeSelectionBBox();
      if (!bbox || !this.selectedNames.length) { return; }
      const rh = this._rotateHandleForBBox(bbox);
      if (Math.abs(x - rh.x) <= 10 && Math.abs(y - rh.y) <= 10) {
        this.dragMode = 'rotate';
        this.rotationCenter = { x: (bbox.left + bbox.right) / 2, y: (bbox.top + bbox.bottom) / 2 };
        this.rotateStartAngle = Math.atan2(y - this.rotationCenter.y, x - this.rotationCenter.x);
        this.initialFramesSnapshot = {};
        for (const n of this.selectedNames) { this.initialFramesSnapshot[n] = { ...this.data.frames[n].frame }; }
        return;
      }
      if (x >= bbox.left && x <= bbox.right && y >= bbox.top && y <= bbox.bottom) {
        const gh = this._getGroupHandleAt(x, y, bbox);
        if (gh) {
          this.resizeHandle = gh;
          this.dragMode = 'resize';
          this.groupBoxInitial = { left: bbox.left, top: bbox.top, right: bbox.right, bottom: bbox.bottom };
          this.initialFramesSnapshot = {};
          for (const n of this.selectedNames) { this.initialFramesSnapshot[n] = { ...this.data.frames[n].frame }; }
        } else {
          this.dragMode = 'move';
          this.initialFramesSnapshot = {};
          for (const n of this.selectedNames) { this.initialFramesSnapshot[n] = { ...this.data.frames[n].frame }; }
        }
      }
      return;
    }
    // If rectangle-select mode is enabled, force select-drag regardless of starting over a frame
    if (this.rectangleSelectEnabled) {
      this.dragMode = 'select';
      return;
    }
    // Check if over a frame or group for move/resize
    const names = Object.keys(this.data.frames || {});
    let overFrame = false;
    // group bbox
    const bbox = this._computeSelectionBBox();
    if (bbox && this.selectedNames.length > 1 && x >= bbox.left && x <= bbox.right && y >= bbox.top && y <= bbox.bottom) {
      overFrame = true;
      // check group handle
      const gh = this._getGroupHandleAt(x, y, bbox);
      if (gh) {
        this.resizeHandle = gh;
        this.dragMode = 'resize';
        this.groupBoxInitial = { left: bbox.left, top: bbox.top, right: bbox.right, bottom: bbox.bottom };
        this.initialFramesSnapshot = {};
        for (const n of this.selectedNames) { this.initialFramesSnapshot[n] = { ...this.data.frames[n].frame }; }
      } else {
        this.dragMode = 'move';
        this.initialFramesSnapshot = {};
        for (const n of this.selectedNames) { this.initialFramesSnapshot[n] = { ...this.data.frames[n].frame }; }
      }
    } else {
      for (const name of names) {
        const meta = this.data.frames[name];
        if (!meta || meta.hidden) { continue; }
        const fr = meta.frame;
        if (x >= fr.x && x <= fr.x + fr.w && y >= fr.y && y <= fr.y + fr.h) {
          // if the frame is locked, skip it
          if (meta.locked) { continue; }
          overFrame = true;
          if (this.selectedNames.length === 1 && this.selectedNames[0] === name) {
            // Check if over handle for resize
            this.resizeHandle = this.getResizeHandle(x, y, fr);
            this.dragMode = this.resizeHandle ? 'resize' : 'move';
            if (this.dragMode === 'move' || this.dragMode === 'resize') {
              this.initialFramesSnapshot = {};
              this.initialFramesSnapshot[name] = { ...fr };
            }
          } else {
            this.dragMode = 'select';
          }
          break;
        }
      }
    }
    if (!overFrame && !ev.ctrlKey && !ev.shiftKey) {
      this.dragMode = 'select';
    }
  }

  onMouseUp(ev: MouseEvent) {
    if (!this.dragStart) { return; }
  const rect = this.canvas!.getBoundingClientRect();
    const x = Math.round((ev.clientX - rect.left));
    const y = Math.round((ev.clientY - rect.top));
    // Create mode: emit new frame on mouseup
    if (this.dragMode === 'create') {
      const cr = this.createRectPreview;
      this.createRectPreview = null;
      this.dragStart = null;
      this.isDragging = false;
      this.dragMode = 'select';
      if (cr && cr.w > 4 && cr.h > 4) {
        this.dispatchEvent(new CustomEvent('create-frame', { detail: { x: Math.round(cr.x), y: Math.round(cr.y), w: Math.round(cr.w), h: Math.round(cr.h) } }));
      }
      this.requestUpdate();
      return;
    }
    if (this.dragMode === 'select' && this.isDragging) {
      // Rectangle select
      const minX = Math.min(this.dragStart.x, x);
      const maxX = Math.max(this.dragStart.x, x);
      const minY = Math.min(this.dragStart.y, y);
      const maxY = Math.max(this.dragStart.y, y);
      const selected: string[] = [];
      for (const [name, f] of Object.entries(this.data.frames)) {
        const fr = (f as any).frame;
        const meta = (f as any);
        if (meta.hidden || meta.locked) { continue; }
        if (fr.x < maxX && fr.x + fr.w > minX && fr.y < maxY && fr.y + fr.h > minY) {
          selected.push(name);
        }
      }
      this.dispatchEvent(new CustomEvent('select-frame', { detail: { names: selected, ctrl: false, shift: false } }));
    } else if (!this.isDragging) {
      // Click select
      // In rectangle-select mode, single click should not perform a normal single selection.
      if (!this.rectangleSelectEnabled && !this.transformMode) {
        this.onClick(ev);
      }
    }
    this.dragStart = null;
    this.isDragging = false;
    // if frames changed during move/resize, dispatch apply-frame for each
    if (this.changedFrames.size) {
      for (const name of Array.from(this.changedFrames)) {
        const fr = this.data.frames[name].frame;
        this.dispatchEvent(new CustomEvent('apply-frame', { detail: { oldName: name, name, frame: { x: fr.x, y: fr.y, w: fr.w, h: fr.h } } }));
      }
      this.changedFrames.clear();
    }
    this.resizeHandle = null;
    this.dragMode = 'select';
    this.groupBoxInitial = null;
    this.rotationCenter = null;
    this.initialFramesSnapshot = {};
    this.requestUpdate();
  }

  private removeNearestGuide(x: number, y: number) {
    let best: { axis: 'x' | 'y'; idx: number; d: number } | null = null;
    this.vGuides.forEach((gx, i) => {
      const d = Math.abs(gx - x);
      if (!best || d < best.d) { best = { axis: 'x', idx: i, d }; }
    });
    this.hGuides.forEach((gy, i) => {
      const d = Math.abs(gy - y);
      if (!best || d < best.d) { best = { axis: 'y', idx: i, d }; }
    });
    if (best && best.d <= 12) {
      if (best.axis === 'x') { this.vGuides.splice(best.idx, 1); }
      else { this.hGuides.splice(best.idx, 1); }
    }
  }

  updated() {
    if (this.clearGuidelinesNonce !== this.lastClearGuidelinesNonce) {
      this.vGuides = [];
      this.hGuides = [];
      this.lastClearGuidelinesNonce = this.clearGuidelinesNonce;
    }
    this.draw();
  }

  // helpers for selection bbox and handles
  private _computeSelectionBBox() {
    if (!this.data || !this.data.frames || !this.selectedNames || !this.selectedNames.length) {
      return null;
    }
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const name of this.selectedNames) {
      const fr = this.data.frames[name]?.frame;
      if (fr) {
        minX = Math.min(minX, fr.x);
        minY = Math.min(minY, fr.y);
        maxX = Math.max(maxX, fr.x + fr.w);
        maxY = Math.max(maxY, fr.y + fr.h);
      }
    }
    if (!isFinite(minX)) {
      return null;
    }
    return { left: minX, top: minY, right: maxX, bottom: maxY };
  }

  private _handlesForBBox(bbox: any) {
    const cx = (bbox.left + bbox.right) / 2;
    const cy = (bbox.top + bbox.bottom) / 2;
    return [
      { name: 'nw', x: bbox.left, y: bbox.top },
      { name: 'n', x: cx, y: bbox.top },
      { name: 'ne', x: bbox.right, y: bbox.top },
      { name: 'e', x: bbox.right, y: cy },
      { name: 'se', x: bbox.right, y: bbox.bottom },
      { name: 's', x: cx, y: bbox.bottom },
      { name: 'sw', x: bbox.left, y: bbox.bottom },
      { name: 'w', x: bbox.left, y: cy }
    ];
  }

  private _getGroupHandleAt(x: number, y: number, bbox: any): string | null {
    const handles = this._handlesForBBox(bbox);
    for (const h of handles) {
      if (Math.abs(x - h.x) < 8 && Math.abs(y - h.y) < 8) {
        return h.name;
      }
    }
    return null;
  }

  private _rotateHandleForBBox(bbox: any) {
    const cx = (bbox.left + bbox.right) / 2;
    return { x: cx, y: bbox.top - 24 };
  }

  private _rotatePoint(p: { x: number; y: number }, center: { x: number; y: number }, angle: number) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const dx = p.x - center.x;
    const dy = p.y - center.y;
    return {
      x: center.x + dx * cos - dy * sin,
      y: center.y + dx * sin + dy * cos
    };
  }

  private getResizeHandle(x: number, y: number, fr: any): string | null {
    const handles = [
      { name: 'nw', x: fr.x, y: fr.y },
      { name: 'n', x: fr.x + fr.w / 2, y: fr.y },
      { name: 'ne', x: fr.x + fr.w, y: fr.y },
      { name: 'e', x: fr.x + fr.w, y: fr.y + fr.h / 2 },
      { name: 'se', x: fr.x + fr.w, y: fr.y + fr.h },
      { name: 's', x: fr.x + fr.w / 2, y: fr.y + fr.h },
      { name: 'sw', x: fr.x, y: fr.y + fr.h },
      { name: 'w', x: fr.x, y: fr.y + fr.h / 2 }
    ];
    for (const h of handles) {
      if (Math.abs(x - h.x) < 10 && Math.abs(y - h.y) < 10) {
        return h.name;
      }
    }
    return null;
  }
}

customElements.define('sprite-canvas', SpriteCanvas);
