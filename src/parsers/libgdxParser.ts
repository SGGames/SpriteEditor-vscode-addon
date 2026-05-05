import { SpriteAtlas, SpriteFrame } from '../types';

/**
 * LibGDX Atlas format parser and exporter
 * This format is used by LibGDX game framework and follows a specific text-based format
 * 
 * Format structure:
 * filename.png
 * size: width,height
 * format: RGBA8888
 * filter: Linear,Linear
 * repeat: none
 * framename
 *   rotate: false
 *   xy: x, y
 *   size: width, height
 *   orig: width, height
 *   offset: 0, 0
 *   index: -1
 */
export class LibGdxParser {
    /**
     * Parse LibGDX .atlas format to SpriteAtlas
     */
    static parseLibGdxToSpriteAtlas(text: string): SpriteAtlas {
        const lines = text
            .split('\n')
            .map(line => line.replace(/\r$/, ''))
            .filter(line => line.trim().length > 0);
        const frames: Record<string, SpriteFrame> = {};
        let meta: any = { size: { w: 0, h: 0 }, image: '' };
        
        let i = 0;
        
        // Parse header - first line should be the image filename
        if (i < lines.length && lines[i].trim().endsWith('.png')) {
            meta.image = lines[i].trim();
            i++;
        }
        
        // Parse atlas metadata
        while (i < lines.length) {
            const line = lines[i].trim();
            
            if (line.startsWith('size:')) {
                const sizeMatch = line.match(/size:\s*(\d+),\s*(\d+)/);
                if (sizeMatch) {
                    meta.size = { w: parseInt(sizeMatch[1], 10), h: parseInt(sizeMatch[2], 10) };
                }
                i++;
            } else if (line.startsWith('format:') || line.startsWith('filter:') || line.startsWith('repeat:')) {
                // Skip metadata lines
                i++;
            } else {
                // This should be a frame name
                break;
            }
        }
        
        // Parse frames
        while (i < lines.length) {
            const frameName = lines[i].trim();
            i++;
            
            let x = 0, y = 0, w = 0, h = 0;
            
            // Parse frame properties
            while (i < lines.length && /^\s+/.test(lines[i])) {
                const line = lines[i].trim();
                
                if (line.startsWith('xy:')) {
                    const xyMatch = line.match(/xy:\s*(\d+),\s*(\d+)/);
                    if (xyMatch) {
                        x = parseInt(xyMatch[1], 10);
                        y = parseInt(xyMatch[2], 10);
                    }
                } else if (line.startsWith('size:')) {
                    const sizeMatch = line.match(/size:\s*(\d+),\s*(\d+)/);
                    if (sizeMatch) {
                        w = parseInt(sizeMatch[1], 10);
                        h = parseInt(sizeMatch[2], 10);
                    }
                }
                // Skip rotate, orig, offset, index for now
                
                i++;
            }
            
            frames[frameName] = { frame: { x, y, w, h } } as SpriteFrame;
        }
        
        return { frames, meta } as SpriteAtlas;
    }

    /**
     * Convert SpriteAtlas to LibGDX .atlas format
     */
    static convertToLibGdx(data: SpriteAtlas): string {
        let atlas = '';
        
        // Header
        atlas += `${data.meta.image}\n`;
        atlas += `size: ${data.meta.size.w},${data.meta.size.h}\n`;
        atlas += `format: RGBA8888\n`;
        atlas += `filter: Linear,Linear\n`;
        atlas += `repeat: none\n`;
        
        // Frames
        for (const [name, frame] of Object.entries(data.frames)) {
            atlas += `${name}\n`;
            atlas += `  rotate: false\n`;
            atlas += `  xy: ${frame.frame.x}, ${frame.frame.y}\n`;
            atlas += `  size: ${frame.frame.w}, ${frame.frame.h}\n`;
            atlas += `  orig: ${frame.frame.w}, ${frame.frame.h}\n`;
            atlas += `  offset: 0, 0\n`;
            atlas += `  index: -1\n`;
        }
        
        return atlas;
    }
}