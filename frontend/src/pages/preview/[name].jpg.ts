// The picture that other sites show beside a shared link, at the 1200 x 630 pixels that they expect.
import { readFileSync } from 'node:fs';
import type { APIRoute, GetStaticPaths } from 'astro';
import sharp from 'sharp';
import { getPosts, getWork, pageFor, previewFor } from '../../content';

const [WIDTH, HEIGHT] = [1200, 630];
// The least part of a picture that must remain. One that would lose more stands whole on black.
const REMAINS = 0.69;

export const getStaticPaths = (async () => {
  const entries = [...(await getWork()).filter(pageFor), ...(await getPosts())];
  const previews = entries.flatMap(({ data }) => previewFor(data.poster) ?? []);
  return [...new Map(previews.map(({ name, file }) => [name, { params: { name }, props: { file } }])).values()];
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const picture = sharp(readFileSync(props.file));
  const { width, height } = (await picture.metadata()).autoOrient;
  const shapes = [width / height, WIDTH / HEIGHT];
  const fit = Math.min(...shapes) / Math.max(...shapes) >= REMAINS ? 'cover' : 'contain';
  const made = await picture.autoOrient().resize(WIDTH, HEIGHT, { fit, background: '#000' }).flatten({ background: '#000' }).jpeg({ quality: 85, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(made), { headers: { 'Content-Type': 'image/jpeg' } });
};
