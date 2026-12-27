// Pictures and videos within a text. Both are saved as a Markdown picture alone in its paragraph,
// which src/markdown.mjs turns into a figure: ![What it shows](../../assets/media/name.mp4 "The caption")
import type { EditorComponentDefinition } from '@sveltia/cms';

type Kind = { id: string; label: string; icon: string; widget: 'image' | 'file'; accept: string; endings: string };

const component = ({ id, label, icon, widget, accept, endings }: Kind): EditorComponentDefinition => ({
  id,
  label,
  icon,
  fields: [
    { name: 'src', label, widget, accept, choose_url: false },
    { name: 'alt', label: `What the ${id} shows`, widget: 'string', hint: 'For readers who cannot see it.' },
    { name: 'caption', label: 'Caption', widget: 'string', required: false, hint: `Printed below the ${id}.` },
  ],
  pattern: new RegExp(`^!\\[(?<alt>[^\\]\\n]*)\\]\\((?<src>[^\\s)]+\\.(?:${endings}))(?: "(?<caption>[^"\\n]*)")?\\)$`, 'mi'),
  toBlock: ({ src = '', alt = '', caption = '' }) =>
    `![${clean(alt)}](${src}${caption ? ` "${clean(caption)}"` : ''})`,
  toPreview: ({ src = '', alt = '' }) => (id === 'video' ? `<video src="${src}" controls muted></video>` : `<img src="${src}" alt="${clean(alt)}">`),
});

// The marks that would end the words too early become their typographic equivalents.
const clean = (words: string) =>
  String(words).replace(/\s+/g, ' ').replace(/"([^"]*)"/g, '“$1”').replaceAll('"', '”').replaceAll('[', '(').replaceAll(']', ')').replaceAll('<', '‹').trim();

export const inText = [
  component({ id: 'picture', label: 'Picture', icon: 'image', widget: 'image', accept: 'image/*', endings: 'jpe?g|png|webp|avif|gif|svg' }),
  component({ id: 'video', label: 'Video', icon: 'movie', widget: 'file', accept: 'video/*', endings: 'mp4' }),
];
