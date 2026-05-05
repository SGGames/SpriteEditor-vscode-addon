// Shared types for the webview side (mirror of backend common types)

export type ImageFormat = 'png' | 'jpg' | 'jpeg' | 'webp' | 'gif' | string;

export interface ImageFile {
  uri: string; // webview uri (vscode-resource) or data URL
  name?: string;
  width?: number;
  height?: number;
  format?: ImageFormat;
}

export interface Region {
  x: number;
  y: number;
  w: number;
  h: number;
  name?: string;
}

export interface Spritesheet {
  image: ImageFile;
  regions: { [name: string]: Region };
}

export type SpritesheetFormat = 'json' | 'plist' | 'libgdx' | 'custom';
