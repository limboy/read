// Renders the image shown when a page is shared, using the book from public/favicon.svg.
// The text uses fonts installed on macOS. Run: node scripts/generate-og-image.mjs
import { readFileSync } from 'node:fs';
import sharp from 'sharp';

const book = readFileSync('public/favicon.svg', 'utf8').match(/<path[^>]*\/>/g).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#f3f1eb" />
  <g transform="translate(83 153) scale(20.25)">${book}</g>
  <g font-family="Helvetica Neue, Helvetica, Arial, PingFang SC, sans-serif">
    <text font-size="100" font-weight="700" letter-spacing="-2" fill="#1a1713">
      <tspan x="496" y="252">Limboy’s</tspan>
      <tspan x="496" y="362">Reading List</tspan>
    </text>
    <text x="500" y="446" font-size="37" fill="#4a4d57">Essays in English and Chinese</text>
  </g>
</svg>`;

await sharp(Buffer.from(svg)).png({ palette: true }).toFile('public/og-image.png');
console.log('public/og-image.png generated.');
