import { SpriteAtlas, SpriteFrame } from '../types';

/**
 * Cocos2d-x compatible plist format parser and exporter
 * This format is used by Cocos2d-x and other game engines
 */
export class PlistParser {
    /**
     * Parse plist XML format to SpriteAtlas
     */
    static parsePlistToSpriteAtlas(text: string): SpriteAtlas {
        // Very small plist parser tailored to the export format produced by convertToPlist
        const frames: Record<string, SpriteFrame> = {};
        const meta: any = { size: { w: 0, h: 0 }, image: '' };

        // Extract textureFileName
        const texMatch = /<key>textureFileName<\/key>\s*<string>(.*?)<\/string>/s.exec(text);
        if (texMatch) {
            meta.image = texMatch[1];
        }

        // Extract size
        const sizeMatch = /<key>size<\/key>\s*<string>\{(\d+),(\d+)\}<\/string>/s.exec(text);
        if (sizeMatch) {
            meta.size = { w: parseInt(sizeMatch[1], 10), h: parseInt(sizeMatch[2], 10) };
        }

        // Extract only the <frames> dictionary block first, then parse each frame entry.
        const framesBlockMatch = /<key>frames<\/key>\s*<dict>([\s\S]*?)<\/dict>\s*<key>metadata<\/key>/s.exec(text);
        const framesBlock = framesBlockMatch ? framesBlockMatch[1] : '';

        const frameRegex = /<key>([^<]+)<\/key>\s*<dict>\s*<key>frame<\/key>\s*<string>\{\{(\d+),(\d+)\},\{(\d+),(\d+)\}\}<\/string>\s*<\/dict>/gs;
        let m: RegExpExecArray | null;
        while ((m = frameRegex.exec(framesBlock)) !== null) {
            const name = m[1].trim();
            const x = parseInt(m[2], 10);
            const y = parseInt(m[3], 10);
            const w = parseInt(m[4], 10);
            const h = parseInt(m[5], 10);
            frames[name] = { frame: { x, y, w, h } } as SpriteFrame;
        }

        return { frames, meta } as SpriteAtlas;
    }

    /**
     * Convert SpriteAtlas to Cocos2d-x compatible plist format
     */
    static convertToPlist(data: SpriteAtlas): string {
        let plist = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>frames</key>
    <dict>`;

        for (const [name, frame] of Object.entries(data.frames)) {
            plist += `
        <key>${name}</key>
        <dict>
            <key>frame</key>
            <string>{{${frame.frame.x},${frame.frame.y}},{${frame.frame.w},${frame.frame.h}}}</string>
        </dict>`;
        }

        plist += `
    </dict>
    <key>metadata</key>
    <dict>
        <key>format</key>
        <integer>2</integer>
        <key>size</key>
        <string>{${data.meta.size.w},${data.meta.size.h}}</string>
        <key>textureFileName</key>
        <string>${data.meta.image}</string>
    </dict>
</dict>
</plist>`;

        return plist;
    }
}