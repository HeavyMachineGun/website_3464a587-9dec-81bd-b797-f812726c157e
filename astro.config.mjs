// @ts-check
import { defineConfig, passthroughImageService } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://template.neural-ops.com',
  integrations: [react(), sitemap()],
  image: {
    service: passthroughImageService()
  },
  vite: {
    plugins: [tailwindcss()],
  },
});