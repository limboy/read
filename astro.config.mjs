// @ts-check
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

const CONTENT_DIR = path.resolve('content');
const IMAGE_TYPES = { png: 'png', jpg: 'jpeg', jpeg: 'jpeg', gif: 'gif', webp: 'webp', svg: 'svg+xml' };

/**
 * scripts/copy-assets.mjs only copies article images on build, so the dev server reads them from content/.
 * @returns {import('vite').Plugin}
 */
function serveContentImages() {
  return {
    name: 'serve-content-images',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const { pathname } = new URL(req.url ?? '/', 'http://localhost');
        const type = IMAGE_TYPES[/** @type {keyof typeof IMAGE_TYPES} */ (path.extname(pathname).slice(1).toLowerCase())];
        if (!type) return next();

        let file = '';
        try {
          file = path.join(CONTENT_DIR, decodeURIComponent(pathname));
        } catch {
          return next();
        }
        if (!file.startsWith(CONTENT_DIR + path.sep) || !fs.existsSync(file)) return next();
        res.setHeader('Content-Type', `image/${type}`);
        fs.createReadStream(file).pipe(res);
      });
    }
  };
}

export default defineConfig({
  site: 'https://read.limboy.me',
  output: 'static',
  server: { port: 8077 },
  integrations: [
    react()
  ],

  vite: {
    plugins: [tailwindcss(), serveContentImages()]
  }
});