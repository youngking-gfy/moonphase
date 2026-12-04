import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { root, inlineTarotArtwork, inlineTarotFonts, loadTarotFontLicenses } from './source.mjs';

export async function renderBundle() {
  const read = path => readFile(join(root, path), 'utf8');
  const [html, rawCSS, rawJS, app, licenses] = await Promise.all([
    read('index.html'), read('src/styles.css'), read('src/tarot.js'), read('src/app.js'), loadTarotFontLicenses()
  ]);
  const [css, js] = await Promise.all([inlineTarotFonts(rawCSS), inlineTarotArtwork(rawJS)]);
  return html
    .replace('<link rel="stylesheet" href="src/styles.css">', () => licenses + '\n<style>' + css + '</style>')
    .replace('<script defer src="src/tarot.js"></script>', () => '<script>' + js.replace(/<\/script/gi, '<\\/script') + '</script>')
    .replace('<script defer src="src/app.js"></script>', () => '<script>' + app.replace(/<\/script/gi, '<\\/script') + '</script>');
}

if (process.argv[1] && new URL(import.meta.url).pathname.endsWith('/' + process.argv[1].split(/[\\/]/).at(-1))) {
  const output = await renderBundle();
  await mkdir(join(root, 'dist'), { recursive: true });
  for (const name of ['index.html', 'tarot.html']) await writeFile(join(root, 'dist', name), output);
  console.log('Built standalone Moonphase Tarot.');
}
