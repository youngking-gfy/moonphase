import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { Script } from 'node:vm';
import { root } from './source.mjs';
import { renderBundle } from './build.mjs';

const expected = await renderBundle();
const scripts = [...expected.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(match => match[1]);
assert.equal(scripts.length, 2, 'Expected tarot logic and restored pack runtime');
for (const script of scripts) new Script(script);
assert.equal((scripts[0].match(/data:image\/webp;base64,/g) || []).length, 24);
assert.match(expected, /id="pack"/);
assert.doesNotMatch(expected, /<(?:script|link)\b[^>]+(?:src|href)=|id="(?:tarot-link|shuffle-deck)"/);
for (const name of ['index.html', 'tarot.html']) {
  assert.equal(await readFile(join(root, 'dist', name), 'utf8'), expected);
}
console.log('PASS tarot art, restored pack runtime and standalone HTML verification');
