/// <reference types="node" />
/// <reference types="mocha" />

import { strict as assert } from 'assert';
import { describe, it } from 'mocha';
import { TemplateEngine } from '../../src/utils/templateEngine';
import { SpriteAtlas } from '../../src/types';

describe('TemplateEngine', () => {
  const atlas: SpriteAtlas = {
    frames: {
      hero_idle_0: { frame: { x: 0, y: 0, w: 16, h: 16 } },
      hero_idle_1: { frame: { x: 16, y: 0, w: 16, h: 16 } }
    },
    meta: {
      app: 'sggspriteeditor',
      image: 'atlas.png',
      size: { w: 256, h: 128 },
      scale: '1'
    }
  };

  it('replaces meta fields', () => {
    const tpl = 'app={{meta.app}};image={{meta.image}}';
    const out = TemplateEngine.applyTemplate(atlas, tpl);
    assert.equal(out, 'app=sggspriteeditor;image=atlas.png');
  });

  it('iterates over frames with each block', () => {
    const tpl = '{{#each frames}}[{{@key}}:{{frame.x}},{{frame.y}},{{frame.w}},{{frame.h}}]{{/each}}';
    const out = TemplateEngine.applyTemplate(atlas, tpl);
    assert.ok(out.includes('[hero_idle_0:0,0,16,16]'));
    assert.ok(out.includes('[hero_idle_1:16,0,16,16]'));
  });

  it('replaces unknown meta fields with empty string', () => {
    const tpl = 'unknown={{meta.unknown}}';
    const out = TemplateEngine.applyTemplate(atlas, tpl);
    assert.equal(out, 'unknown=');
  });

  it('replaces numeric meta fields using string conversion', () => {
    const tpl = 'width={{meta.size}};scale={{meta.scale}}';
    const out = TemplateEngine.applyTemplate(atlas, tpl);
    assert.equal(out, 'width=[object Object];scale=1');
  });

  it('leaves each blocks empty when there are no frames', () => {
    const tpl = 'frames={{#each frames}}{{@key}}{{/each}}';
    const out = TemplateEngine.applyTemplate({ ...atlas, frames: {} }, tpl);
    assert.equal(out, 'frames=');
  });

  it('replaces repeated frame placeholders inside each blocks', () => {
    const tpl = '{{#each frames}}{{@key}}={{frame.w}}x{{frame.h}};{{frame.w}}x{{frame.h}}|{{/each}}';
    const out = TemplateEngine.applyTemplate(atlas, tpl);
    assert.ok(out.includes('hero_idle_0=16x16;16x16|'));
    assert.ok(out.includes('hero_idle_1=16x16;16x16|'));
  });
});
