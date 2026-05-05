import { SpriteAtlas } from '../types';
import { JsonParser } from './jsonParser';
import { PlistParser } from './plistParser';
import { LibGdxParser } from './libgdxParser';

export type AtlasFormat = 'json' | 'plist' | 'libgdx';

/**
 * Factory for parsing different atlas formats
 */
export class AtlasParserFactory {
    /**
     * Detect format from file extension or content
     */
    static detectFormat(filePath: string, content?: string): AtlasFormat {
        const ext = filePath.toLowerCase();
        
        if (ext.endsWith('.plist') || ext.endsWith('.atlas.plist')) {
            return 'plist';
        } else if (ext.endsWith('.atlas') && !ext.endsWith('.json')) {
            // LibGDX atlas files typically have .atlas extension
            return 'libgdx';
        } else {
            // Default to JSON for .json files and unknown extensions
            return 'json';
        }
    }

    /**
     * Parse atlas content based on detected format
     */
    static parse(content: string, format: AtlasFormat): SpriteAtlas {
        switch (format) {
            case 'plist':
                return PlistParser.parsePlistToSpriteAtlas(content);
            case 'libgdx':
                return LibGdxParser.parseLibGdxToSpriteAtlas(content);
            case 'json':
            default:
                return JsonParser.parseJsonToSpriteAtlas(content);
        }
    }

    /**
     * Convert sprite atlas to specified format
     */
    static convert(data: SpriteAtlas, format: AtlasFormat): string {
        switch (format) {
            case 'plist':
                return PlistParser.convertToPlist(data);
            case 'libgdx':
                return LibGdxParser.convertToLibGdx(data);
            case 'json':
            default:
                return JsonParser.convertToJson(data);
        }
    }
}