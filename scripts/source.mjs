import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('../', import.meta.url));
export async function inlineTarotFonts(css) {
  const fonts = [...css.matchAll(/url\(\.\.\/assets\/fonts\/([\w-]+\.woff2)\)/g)];
  for (const [url, name] of fonts) {
    const bytes = await readFile(join(root, 'assets', 'fonts', name));
    if (bytes.toString('ascii', 0, 4) !== 'wOF2') throw new Error('Invalid font: ' + name);
    css = css.replace(url, () => 'url(data:font/woff2;base64,' + bytes.toString('base64') + ')');
  }
  return css;
}

export async function loadTarotFontLicenses() {
  const names = ['OFL-NotoSerifSC.txt', 'OFL-Cinzel.txt'];
  const texts = await Promise.all(names.map(name => readFile(join(root, 'assets', 'fonts', name), 'utf8')));
  return '<!-- Embedded font licenses\n' + texts.join('\n\n').replaceAll('--', '—') + '\n-->';
}

export async function inlineTarotArtwork(source) {
  const declaration = "illustrationFiles.map(name => 'assets/moonphase/' + name + '.webp')";
  if (!source.includes(declaration)) throw new Error('Tarot artwork declaration missing.');
  const names = Array.from({ length: 22 }, (_, i) => 'ar' + String(i).padStart(2, '0')).concat('eclipse-back', 'pack');
  const artwork = await Promise.all(names.map(async name => {
    const bytes = await readFile(join(root, 'assets', 'moonphase', name + '.webp'));
    if (bytes.toString('ascii', 0, 4) !== 'RIFF' || bytes.toString('ascii', 8, 12) !== 'WEBP') {
      throw new Error('Invalid tarot WebP: ' + name);
    }
    return 'data:image/webp;base64,' + bytes.toString('base64');
  }));
  return source.replace(declaration, () => JSON.stringify(artwork));
}

