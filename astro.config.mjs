// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',
  server: { port: 8077 },
  integrations: [
    react()
  ],

  vite: {
    plugins: [tailwindcss()]
  }
});