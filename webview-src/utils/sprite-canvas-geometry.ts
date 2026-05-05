export type BBox = { left: number; top: number; right: number; bottom: number };
export type HandleName = 'nw' | 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w';

export function computeSelectionBBox(
  frames: Record<string, any> | undefined,
  selectedNames: string[]
): BBox | null {
  if (!frames || !selectedNames?.length) { return null; }

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  for (const name of selectedNames) {
    const fr = frames[name]?.frame;
    if (!fr) { continue; }
    minX = Math.min(minX, fr.x);
    minY = Math.min(minY, fr.y);
    maxX = Math.max(maxX, fr.x + fr.w);
    maxY = Math.max(maxY, fr.y + fr.h);
  }

  if (!isFinite(minX)) { return null; }
  return { left: minX, top: minY, right: maxX, bottom: maxY };
}

export function handlesForBBox(bbox: BBox) {
  const cx = (bbox.left + bbox.right) / 2;
  const cy = (bbox.top + bbox.bottom) / 2;
  return [
    { name: 'nw' as const, x: bbox.left, y: bbox.top },
    { name: 'n' as const, x: cx, y: bbox.top },
    { name: 'ne' as const, x: bbox.right, y: bbox.top },
    { name: 'e' as const, x: bbox.right, y: cy },
    { name: 'se' as const, x: bbox.right, y: bbox.bottom },
    { name: 's' as const, x: cx, y: bbox.bottom },
    { name: 'sw' as const, x: bbox.left, y: bbox.bottom },
    { name: 'w' as const, x: bbox.left, y: cy }
  ];
}

export function getGroupHandleAt(x: number, y: number, bbox: BBox): HandleName | null {
  for (const h of handlesForBBox(bbox)) {
    if (Math.abs(x - h.x) < 8 && Math.abs(y - h.y) < 8) {
      return h.name;
    }
  }
  return null;
}

export function rotateHandleForBBox(bbox: BBox) {
  const cx = (bbox.left + bbox.right) / 2;
  return { x: cx, y: bbox.top - 24 };
}

export function rotatePoint(p: { x: number; y: number }, center: { x: number; y: number }, angle: number) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const dx = p.x - center.x;
  const dy = p.y - center.y;
  return {
    x: center.x + dx * cos - dy * sin,
    y: center.y + dx * sin + dy * cos
  };
}

export function getResizeHandle(x: number, y: number, fr: any): HandleName | null {
  const handles = [
    { name: 'nw' as const, x: fr.x, y: fr.y },
    { name: 'n' as const, x: fr.x + fr.w / 2, y: fr.y },
    { name: 'ne' as const, x: fr.x + fr.w, y: fr.y },
    { name: 'e' as const, x: fr.x + fr.w, y: fr.y + fr.h / 2 },
    { name: 'se' as const, x: fr.x + fr.w, y: fr.y + fr.h },
    { name: 's' as const, x: fr.x + fr.w / 2, y: fr.y + fr.h },
    { name: 'sw' as const, x: fr.x, y: fr.y + fr.h },
    { name: 'w' as const, x: fr.x, y: fr.y + fr.h / 2 }
  ];

  for (const h of handles) {
    if (Math.abs(x - h.x) < 10 && Math.abs(y - h.y) < 10) {
      return h.name;
    }
  }

  return null;
}
