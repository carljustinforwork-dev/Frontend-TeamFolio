import { readFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import assert from 'node:assert/strict';
import { test } from 'node:test';

const root = resolve(import.meta.dirname, '..');
const screens = JSON.parse(readFileSync(resolve(root, 'screens.json'), 'utf8'));

test('every Stitch frame has a separate, linked HTML/CSS/JS triplet', () => {
  assert.equal(screens.length, 25);
  assert.equal(new Set(screens.map(screen => screen.id)).size, screens.length);
  for (const {group, slug} of screens) {
    const path = resolve(root, 'src/pages', group, slug+'.html');
    const page = readFileSync(path, 'utf8');
    assert.ok(page.includes('href="./'+slug+'.css"'), slug);
    assert.ok(page.includes('src="./'+slug+'.js"'), slug);
    assert.doesNotMatch(page, /<style\b|\sstyle\s*=|<script(?![^>]*\bsrc=)[^>]*>|\son[a-z]+\s*=/i, slug);
    assert.doesNotMatch(page, /href="#"/, slug);
    for (const [, url] of page.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      if (/^(?:[a-z]+:|#)/i.test(url)) continue;
      const filename = url.split(/[?#]/)[0];
      const local = url.startsWith('/') ? resolve(root, 'public', filename.slice(1)) : resolve(dirname(path), filename);
      assert.ok(existsSync(local), slug+' → '+url);
    }
  }
});

