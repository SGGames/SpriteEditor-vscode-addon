/**
 * Type definitions for Sprite Atlas Editor
 */

export interface SpriteFrame {
    frame: {
        x: number;
        y: number;
        w: number;
        h: number;
    };
}

export interface SpriteAtlas {
    frames: { [key: string]: SpriteFrame };
    meta: {
        app: string;
        image: string;
        size: { w: number; h: number };
        scale: string;
    };
}

export interface WebviewMessage {
    type: 'update' | 'updateDocument' | 'export' | 'scaleFrames';
    data?: SpriteAtlas;
    imageUri?: string;
    format?: string;
    template?: string;
    // following fields only for scaleFrames
    newWidth?: number;
    newHeight?: number;
    scaleX?: number;
    scaleY?: number;
}

export interface ExportOptions {
    format: 'json' | 'plist' | 'custom';
    template?: string;
}

// Common image / spritesheet types
export type ImageFormat = 'png' | 'jpg' | 'jpeg' | 'webp' | 'gif' | string;

export interface ImageFile {
    uri: string; // file:// or webview uri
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