// Serves each video of src/assets/media at /media, with its smaller copy, where a page or a text can name it.
import { globSync, readFileSync } from 'node:fs';
import { basename } from 'node:path';
import type { APIRoute, GetStaticPaths } from 'astro';

export const getStaticPaths = (() =>
  globSync('src/assets/{media,av1}/*.mp4').map((file) => ({ params: { name: basename(file, '.mp4') }, props: { file } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(new Uint8Array(readFileSync(props.file)), { headers: { 'Content-Type': 'video/mp4' } });
