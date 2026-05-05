/// <reference types="node" />
/// <reference types="mocha" />

import { strict as assert } from 'assert';
import { describe, it } from 'mocha';
import { AtlasParserFactory } from '../../src/parsers/atlasParserFactory';
import { JsonParser } from '../../src/parsers/jsonParser';
import { PlistParser } from '../../src/parsers/plistParser';
import { LibGdxParser } from '../../src/parsers/libgdxParser';
import { SpriteAtlas } from '../../src/types';

describe('AtlasParserFactory.detectFormat', () => {
    it('detects plist from .plist extension', () => {
        assert.equal(AtlasParserFactory.detectFormat('hero.plist'), 'plist');
    });

    it('detects libgdx from .atlas extension', () => {
        assert.equal(AtlasParserFactory.detectFormat('hero.atlas'), 'libgdx');
    });

    it('defaults to json for .atlas.json extension', () => {
        assert.equal(AtlasParserFactory.detectFormat('hero.atlas.json'), 'json');
    });

    it('defaults to json for unknown extension', () => {
        assert.equal(AtlasParserFactory.detectFormat('hero.custom'), 'json');
    });
});

describe('AtlasParserFactory.convert', () => {
    const atlas: SpriteAtlas = {
        frames: {
            hero_0: { frame: { x: 1, y: 2, w: 3, h: 4 } }
        },
        meta: {
            app: 'sggspriteeditor',
            image: 'hero.png',
            size: { w: 64, h: 64 },
            scale: '1'
        }
    };

    it('converts to json', () => {
        const out = AtlasParserFactory.convert(atlas, 'json');
        assert.ok(out.includes('"frames"'));
        assert.ok(out.includes('"hero_0"'));
    });

    it('converts to plist', () => {
        const out = AtlasParserFactory.convert(atlas, 'plist');
        assert.ok(out.includes('<plist version="1.0">'));
        assert.ok(out.includes('<key>hero_0</key>'));
    });

    it('converts to libgdx', () => {
        const out = AtlasParserFactory.convert(atlas, 'libgdx');
        assert.ok(out.includes('hero.png'));
        assert.ok(out.includes('hero_0'));
    });
});

describe('AtlasParserFactory.parse', () => {
    it('parses json content', () => {
        const content = JSON.stringify({
            frames: { a: { frame: { x: 1, y: 2, w: 3, h: 4 } } },
            meta: { app: 'x', image: 'a.png', size: { w: 10, h: 10 }, scale: '1' }
        });
        const parsed = AtlasParserFactory.parse(content, 'json');
        assert.deepEqual(parsed.frames.a.frame, { x: 1, y: 2, w: 3, h: 4 });
    });

        it('parses plist content via the factory', () => {
                const content = `<?xml version="1.0" encoding="UTF-8"?>
<plist version="1.0">
<dict>
    <key>frames</key>
    <dict>
        <key>hero_idle</key>
        <dict>
            <key>frame</key>
            <string>{{2,4},{6,8}}</string>
        </dict>
    </dict>
    <key>metadata</key>
    <dict>
        <key>size</key>
        <string>{32,64}</string>
        <key>textureFileName</key>
        <string>hero.png</string>
    </dict>
</dict>
</plist>`;

                const parsed = AtlasParserFactory.parse(content, 'plist');

                assert.equal(parsed.meta.image, 'hero.png');
                assert.deepEqual(parsed.frames.hero_idle.frame, { x: 2, y: 4, w: 6, h: 8 });
        });

        it('parses libgdx content via the factory', () => {
                const content = `sheet.png
size: 128,256
format: RGBA8888
filter: Linear,Linear
repeat: none
walk_0
    rotate: false
    xy: 9, 10
    size: 11, 12
    orig: 11, 12
    offset: 0, 0
    index: -1`;

                const parsed = AtlasParserFactory.parse(content, 'libgdx');

                assert.equal(parsed.meta.size.w, 128);
                assert.deepEqual(parsed.frames.walk_0.frame, { x: 9, y: 10, w: 11, h: 12 });
        });
});

describe('JsonParser', () => {
    it('round-trips atlas data as JSON', () => {
        const atlas: SpriteAtlas = {
            frames: {
                hero_0: { frame: { x: 1, y: 2, w: 3, h: 4 } }
            },
            meta: {
                app: 'sggspriteeditor',
                image: 'hero.png',
                size: { w: 256, h: 128 },
                scale: '1'
            }
        };

        const json = JsonParser.convertToJson(atlas);
        const parsed = JsonParser.parseJsonToSpriteAtlas(json);

        assert.deepEqual(parsed, atlas);
    });
});

describe('PlistParser', () => {
    it('converts and parses frame coordinates and metadata', () => {
        const atlas: SpriteAtlas = {
            frames: {
                idle_0: { frame: { x: 10, y: 20, w: 30, h: 40 } },
                idle_1: { frame: { x: 50, y: 60, w: 70, h: 80 } }
            },
            meta: {
                app: 'sggspriteeditor',
                image: 'atlas.png',
                size: { w: 1024, h: 512 },
                scale: '1'
            }
        };

        const plist = PlistParser.convertToPlist(atlas);
        const parsed = PlistParser.parsePlistToSpriteAtlas(plist);

        assert.equal(parsed.meta.image, 'atlas.png');
        assert.equal(parsed.meta.size.w, 1024);
        assert.equal(parsed.meta.size.h, 512);
        assert.deepEqual(parsed.frames.idle_0.frame, { x: 10, y: 20, w: 30, h: 40 });
        assert.deepEqual(parsed.frames.idle_1.frame, { x: 50, y: 60, w: 70, h: 80 });
    });

        it('returns empty frames when the plist has no frame entries', () => {
                const parsed = PlistParser.parsePlistToSpriteAtlas(`<?xml version="1.0" encoding="UTF-8"?>
<plist version="1.0">
<dict>
    <key>frames</key>
    <dict></dict>
    <key>metadata</key>
    <dict>
        <key>size</key>
        <string>{16,32}</string>
        <key>textureFileName</key>
        <string>empty.png</string>
    </dict>
</dict>
</plist>`);

                assert.deepEqual(parsed.frames, {});
                assert.equal(parsed.meta.image, 'empty.png');
                assert.deepEqual(parsed.meta.size, { w: 16, h: 32 });
        });
});

describe('LibGdxParser', () => {
    it('converts and parses libgdx frame properties', () => {
        const atlas: SpriteAtlas = {
            frames: {
                run_0: { frame: { x: 5, y: 6, w: 7, h: 8 } },
                run_1: { frame: { x: 15, y: 16, w: 17, h: 18 } }
            },
            meta: {
                app: 'sggspriteeditor',
                image: 'sheet.png',
                size: { w: 512, h: 256 },
                scale: '1'
            }
        };

        const libgdx = LibGdxParser.convertToLibGdx(atlas);
        const parsed = LibGdxParser.parseLibGdxToSpriteAtlas(libgdx);

        assert.equal(parsed.meta.image, 'sheet.png');
        assert.equal(parsed.meta.size.w, 512);
        assert.equal(parsed.meta.size.h, 256);
        assert.deepEqual(parsed.frames.run_0.frame, { x: 5, y: 6, w: 7, h: 8 });
        assert.deepEqual(parsed.frames.run_1.frame, { x: 15, y: 16, w: 17, h: 18 });
    });

        it('parses atlas files with blank lines between frame blocks', () => {
                const parsed = LibGdxParser.parseLibGdxToSpriteAtlas(`sheet.png
size: 256,128
format: RGBA8888
filter: Linear,Linear
repeat: none

idle
    rotate: false
    xy: 1, 2
    size: 3, 4
    orig: 3, 4
    offset: 0, 0
    index: -1

run
    rotate: false
    xy: 5, 6
    size: 7, 8
    orig: 7, 8
    offset: 0, 0
    index: -1`);

                assert.equal(parsed.meta.image, 'sheet.png');
                assert.deepEqual(parsed.frames.idle.frame, { x: 1, y: 2, w: 3, h: 4 });
                assert.deepEqual(parsed.frames.run.frame, { x: 5, y: 6, w: 7, h: 8 });
        });
});
