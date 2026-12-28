// Lets a text hold pictures and videos. Both are written as a picture alone in its paragraph:
// ![What it shows](../../assets/media/name.mp4 "The caption")
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { sourcesFor } from './videos.mjs';

const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

// The size that the file itself states, so that the page keeps room for the video before it loads.
function sizeOf(path) {
  const bytes = readFileSync(path);
  for (let at = bytes.indexOf('tkhd'); at !== -1; at = bytes.indexOf('tkhd', at + 4)) {
    const end = at - 4 + bytes.readUInt32BE(at - 4);
    const [width, height] = [bytes.readUInt32BE(end - 8) >> 16, bytes.readUInt32BE(end - 4) >> 16];
    if (width && height) return { width, height };
  }
  throw new Error(`${path} is not a video that a browser can show.`);
}

export const videos = {
  name: 'videos',
  paragraph(node, ctx) {
    const [image, ...others] = node.children;
    if (others.length > 0 || image?.type !== 'image' || !image.url.endsWith('.mp4')) return;
    const file = basename(image.url);
    const sources = sourcesFor(file);
    if (!sources) throw new Error(`A text names a video that does not exist: ${image.url}`);
    if (!image.alt) throw new Error(`The video ${file} needs words that say what it shows.`);
    const { width, height } = sizeOf(`src/assets/media/${file}`);
    ctx.replaceNode(node, {
      type: 'html',
      value:
        `<figure><div class="clip"><video width="${width}" height="${height}" aria-label="${escape(image.alt)}" preload="metadata" controls muted loop playsinline>${sources.map(({ src, type }) => `<source src="${escape(src)}" type="${escape(type)}">`).join('')}</video></div>` +
        `${image.title ? `<figcaption>${escape(image.title)}</figcaption>` : ''}</figure>`,
    });
  },
};

export const captions = {
  name: 'captions',
  element: {
    filter: ['p'],
    visit(node, ctx) {
      const [image, ...others] = node.children;
      if (others.length > 0 || image?.type !== 'element' || image.tagName !== 'img') return;
      const { title, ...properties } = image.properties;
      if (!properties.alt) throw new Error(`The picture ${properties.src} needs words that say what it shows.`);
      const caption = title ? [{ type: 'element', tagName: 'figcaption', properties: {}, children: [{ type: 'text', value: title }] }] : [];
      ctx.replaceNode(node, { type: 'element', tagName: 'figure', properties: {}, children: [{ ...image, properties }, ...caption] });
    },
  },
};

// A wide table or a long line of code scrolls within itself, by the keyboard as well.
export const scrolling = {
  name: 'scrolling',
  element: {
    filter: ['table', 'pre'],
    visit(node, ctx) {
      if (node.tagName === 'pre') ctx.setProperty(node, 'tabIndex', 0);
      else ctx.wrapNode(node, { type: 'element', tagName: 'div', properties: { className: ['wide'], tabIndex: 0, role: 'group', ariaLabel: 'Table' }, children: [] });
    },
  },
};
