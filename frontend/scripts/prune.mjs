// src/pages/media serves every video in src/assets/media, even one whose page is a draft.
// This removes the videos that no finished page shows.
import { globSync, readFileSync, rmSync } from 'node:fs';
import { basename } from 'node:path';

const pages = globSync('dist/**/*.html').map((file) => readFileSync(file, 'utf8')).join('');
for (const video of globSync('dist/media/*.mp4')) {
  if (!pages.includes(basename(video))) rmSync(video);
}
