// Renders every icon from public/favicon.svg. Run: node scripts/generate-icons.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const svg = readFileSync('public/favicon.svg', 'utf8');
// Phones cut their own corners, so home-screen icons fill the whole square.
const square = svg.replace(' rx="3"', '');

const render = (source, size) =>
  sharp(Buffer.from(source), { density: (72 * size) / 16 })
    .resize(size, size)
    .png()
    .toBuffer();

/** An .ico file is a small directory followed by the PNGs themselves. */
function ico(images) {
  const header = Buffer.alloc(6 + images.length * 16);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, png }, i) => {
    const entry = 6 + i * 16;
    header.writeUInt8(size, entry);
    header.writeUInt8(size, entry + 1);
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(png.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += png.length;
  });
  return Buffer.concat([header, ...images.map(({ png }) => png)]);
}

const small = await Promise.all(
  [16, 32, 48].map(async (size) => ({ size, png: await render(svg, size) })),
);
writeFileSync('public/favicon.ico', ico(small));
writeFileSync('public/favicon.png', await render(svg, 32));
writeFileSync('public/apple-touch-icon.png', await render(square, 180));
writeFileSync('public/icon-192.png', await render(square, 192));
writeFileSync('public/icon-512.png', await render(square, 512));
console.log('Icons generated from public/favicon.svg.');
