import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';

// Share the exact monogram paths between the header and browser icons.
const source = await readFile('public/monogram.svg', 'utf8');
const mark = source.match(/<g[\s\S]*<\/g>/)[0];
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><rect width="64" height="64" rx="12" fill="#f8f7f3"/><g transform="translate(8 12)" color="#242621">${mark}</g></svg>\n`;
await writeFile('public/monogram-icon.svg', icon);
for (const size of [32, 180]) {
  await sharp(Buffer.from(icon)).resize(size, size).png().toFile(`public/monogram-${size}.png`);
}
