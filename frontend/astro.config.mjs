import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import { captions, scrolling, videos } from './src/markdown.mjs';

export default defineConfig({
  site: 'https://erolcemiloglu.com',
  // One plain file per page, such as work/eeg-robot-arm.html, so that any host can serve them.
  build: { format: 'file', inlineStylesheets: 'never' },
  trailingSlash: 'never',
  // Vite otherwise places small scripts inside the page, where vercel.json's
  // content security policy would refuse to run them.
  vite: { build: { assetsInlineLimit: 0 } },
  // Prism marks code with classes. The alternative writes styles into the page, which the policy refuses.
  markdown: { syntaxHighlight: 'prism', processor: satteri({ mdastPlugins: [videos], hastPlugins: [captions, scrolling] }) },
  integrations: [sitemap()],
});
