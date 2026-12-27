// Builds the editing form into dist/admin, after Astro has built the site.
import { globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';

const root = fileURLToPath(new URL('.', import.meta.url));
const site = fileURLToPath(new URL('..', import.meta.url));

// Every preview on Vercel is a trial: it edits a copy that stays in the visitor's browser and
// needs no sign-in. TRIAL=1 does the same elsewhere.
const trial = process.env.VERCEL_ENV === 'preview' || process.env.TRIAL === '1';

const seed = (): Plugin => ({
  name: 'seed-the-trial',
  apply: 'build',
  transformIndexHtml: () => [{ tag: 'link', attrs: { rel: 'cms-seed-url', href: '/admin/seed/manifest.json' }, injectTo: 'head' }],
  generateBundle() {
    const files = globSync(['src/content/**/*.{md,json}', 'src/assets/media/*'], { cwd: site }).map((file) => file.replaceAll('\\', '/'));
    for (const file of files) this.emitFile({ type: 'asset', fileName: `seed/frontend/${file}`, source: readFileSync(`${site}/${file}`) });
    this.emitFile({ type: 'asset', fileName: 'seed/manifest.json', source: JSON.stringify({ files: files.map((file) => `frontend/${file}`) }) });
  },
});

export default defineConfig({
  root,
  base: '/admin/',
  define: { __TRIAL__: JSON.stringify(trial) },
  plugins: trial ? [seed()] : [],
  build: { outDir: '../dist/admin', emptyOutDir: true, chunkSizeWarningLimit: 4000 },
});
