import { SpriteAtlas, SpriteFrame } from '../types';

/**
 * JSON format parser for Pixi.js and Phaser.js compatible texture atlases
 * This is the standard JSON format used by TexturePacker and similar tools
 */
export class JsonParser {
    /**
     * Parse JSON format to SpriteAtlas
     */
    static parseJsonToSpriteAtlas(text: string): SpriteAtlas {
        return JSON.parse(text) as SpriteAtlas;
    }

    /**
     * Convert SpriteAtlas to JSON format (Pixi.js/Phaser.js compatible)
     */
    static convertToJson(data: SpriteAtlas): string {
        return JSON.stringify(data, null, 2);
    }
}