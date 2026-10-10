import sharp from 'sharp';
import { readFileSync } from 'fs';

const imageBuffer = readFileSync('public/app-icon.png');

async function generate() {
  await sharp(imageBuffer)
    .resize(192, 192)
    .png()
    .toFile('public/pwa-192x192.png');
  
  await sharp(imageBuffer)
    .resize(512, 512)
    .png()
    .toFile('public/pwa-512x512.png');
  
  await sharp(imageBuffer)
    .resize(180, 180)
    .flatten({ background: '#ffffff' })
    .png()
    .toFile('public/apple-touch-icon.png');
    
  await sharp(imageBuffer)
    .resize(32, 32)
    .png()
    .toFile('public/favicon.png');
    
  console.log('Icons generated from public/app-icon.png.');
}

generate().catch(console.error);
