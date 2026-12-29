// Writes the smaller AV1 copy of every video that lacks one: npm run av1. It needs ffmpeg.
// Run it after adding a video by hand or from the board. Until then the site shows the plain video.
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, globSync, mkdirSync, renameSync, rmSync, statSync } from 'node:fs';
import { smallerCopy } from '../src/videos.mjs';

const SAME = 0.993; // The least likeness to the video, as SSIM, at which nobody should see a difference.
const WORTH = 0.85; // A copy that is not at least this much smaller is not kept.

const videos = globSync('src/assets/media/*.mp4');
mkdirSync('src/assets/av1', { recursive: true });

for (const video of videos) {
  const copy = smallerCopy(video);
  if (existsSync(copy)) continue;
  const trial = `${copy}.trial.mp4`;
  let kept;
  for (const quality of [35, 39, 43]) {
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', video, '-map', '0:v:0', '-map_metadata', '-1', '-c:v', 'libsvtav1', '-preset', '4', '-crf', quality, '-pix_fmt', 'yuv420p', '-movflags', '+faststart', trial], { stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, SVT_LOG: '1' } });
    const compared = spawnSync('ffmpeg', ['-i', trial, '-i', video, '-lavfi', 'ssim', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
    const likeness = Number(/All:([\d.]+)/.exec(compared)?.[1]);
    if (!(likeness >= SAME)) break;
    renameSync(trial, copy);
    kept = { quality, likeness };
  }
  rmSync(trial, { force: true });
  const share = kept ? statSync(copy).size / statSync(video).size : 1;
  if (share > WORTH) {
    rmSync(copy, { force: true });
    console.log(`${video}: no copy is both good and smaller enough.`);
  } else {
    console.log(`${video}: ${Math.round(share * 100)}% of the size, likeness ${kept.likeness}.`);
  }
}

const wanted = new Set(videos.map(smallerCopy));
for (const old of globSync('src/assets/av1/*.mp4')) if (!wanted.has(old)) rmSync(old);
