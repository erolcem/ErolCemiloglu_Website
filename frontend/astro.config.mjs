import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://erolcemiloglu.com',
  // One plain file per page, such as work/eeg-robot-arm.html, so that any host can serve them.
  build: { format: 'file', inlineStylesheets: 'never' },
  trailingSlash: 'never',
  // Vite otherwise places small scripts inside the page, where vercel.json's
  // content security policy would refuse to run them.
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: [sitemap()],
});
