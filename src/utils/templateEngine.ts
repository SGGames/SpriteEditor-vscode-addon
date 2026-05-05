import { SpriteAtlas } from '../types';

/**
 * Custom template engine for sprite atlas export
 * Supports Handlebars-like syntax for generating custom formats
 */
export class TemplateEngine {
    /**
     * Apply template with Handlebars-like syntax to sprite atlas data
     */
    static applyTemplate(data: SpriteAtlas, template: string): string {
        let result = template;
        
        // Replace meta values
        result = result.replace(/{{meta\.(\w+)}}/g, (match, key) => {
            return data.meta[key as keyof typeof data.meta]?.toString() || '';
        });

        // Replace frame iteration
        const framePattern = /{{#each frames}}(.*?){{\/each}}/gs;
        result = result.replace(framePattern, (match, content) => {
            return Object.entries(data.frames).map(([name, frame]) => {
                return content
                    .replace(/{{@key}}/g, name)
                    .replace(/{{frame\.x}}/g, frame.frame.x.toString())
                    .replace(/{{frame\.y}}/g, frame.frame.y.toString())
                    .replace(/{{frame\.w}}/g, frame.frame.w.toString())
                    .replace(/{{frame\.h}}/g, frame.frame.h.toString());
            }).join('');
        });

        return result;
    }
}