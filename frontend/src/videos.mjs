// Where the videos lie and how a page offers them. Used by the pages and by src/markdown.mjs.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { basename } from 'node:path';

// scripts/av1.mjs writes a smaller copy of a video in the newer AV1 format, for browsers that can
// play it. Its name holds a mark of the video's bytes, so a video that is replaced loses its old copy.
export const smallerCopy = (file) =>
  `src/assets/av1/${basename(file, '.mp4')}.${createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 8)}.mp4`;

// The files to offer for a video, best first. A browser takes the first one that it can play.
export function sourcesFor(name) {
  const file = `src/assets/media/${name}`;
  if (!existsSync(file)) return undefined;
  const plain = { src: `/media/${name}`, type: 'video/mp4' };
  const copy = smallerCopy(file);
  return existsSync(copy) ? [{ src: `/media/${basename(copy)}`, type: 'video/mp4; codecs="av01.0.08M.08"' }, plain] : [plain];
}
