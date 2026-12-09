import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://guia-de-compras.lumazestore.workers.dev',
  integrations: [sitemap()],
});
