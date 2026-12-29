import { basename } from 'node:path';
import type { ImageMetadata } from 'astro';
import type { CollectionEntry } from 'astro:content';
import { getCollection, getEntry } from 'astro:content';
import stored from './repos.json';
import { sourcesFor } from './videos.mjs';

const shown = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

export const getWork = async () =>
  (await getCollection('work', shown)).sort((a, b) => a.data.order - b.data.order);

// The projects that Home shows. If none is chosen, the first still stands there, so that Home is never empty.
export async function getHighlights() {
  const work = await getWork();
  const chosen = work.filter(({ data }) => data.home);
  return chosen.length > 0 ? chosen : work.slice(0, 1);
}

// What still continues comes first, and then what ended last. A year alone counts as its last month,
// and of two entries that ended together the one that began later comes first.
const ending = (end?: string) => (!end ? '9999-12' : end.length === 4 ? `${end}-12` : end);
export const getExperience = async () =>
  (await getCollection('experience', shown)).sort(
    (a, b) => ending(b.data.end).localeCompare(ending(a.data.end)) || b.data.start.localeCompare(a.data.start),
  );

export const getPosts = async () =>
  (await getCollection('posts', shown)).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

export type Post = CollectionEntry<'posts'>;
export type Work = CollectionEntry<'work'>;

// A project has a page of its own once something is written about it beyond its summary.
export const pageFor = ({ id, body, data }: Work) =>
  body?.trim() || data.part || data.outcome || data.trouble ? `/work/${id}` : undefined;

// The project that a post is about. A post may wait for a project that is still a draft.
export async function projectOf({ id, data }: Post) {
  if (!data.project) return undefined;
  if (!(await getEntry('work', data.project))) throw new Error(`The post ${id} names a project that does not exist: ${data.project}`);
  return (await getWork()).find((entry) => entry.id === data.project);
}

export const postsAbout = async ({ id }: Work) => (await getPosts()).filter(({ data }) => data.project === id);

// The summary of a post, or else the beginning of its text, in at most 200 characters.
export function summaryOf({ data, body = '' }: Post) {
  if (data.summary) return data.summary;
  const paragraph = body
    .replaceAll(/^(`{3,}|~{3,})[^]*?^\1/gm, '')
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .find((part) => part && !/^(#|!\[|\||>|[-*+] |\d+[.)] |<)/.test(part));
  if (!paragraph) return data.title;
  const words = paragraph
    .replaceAll(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replaceAll(/[*`]|(?<!\w)_|_(?!\w)|\\(?=\W)/g, '')
    .replaceAll(/\s+/g, ' ');
  const [first] = [...new Intl.Segmenter('en-AU', { granularity: 'sentence' }).segment(words)].map(({ segment }) => segment.trim());
  return first.length <= 200 ? first : `${first.slice(0, 199).replace(/\s+\S*$/, '')}…`;
}

// The picture that other sites show beside a link, which src/pages/preview prepares.
export function previewFor(poster?: ImageMetadata) {
  if (!poster) return undefined;
  const { fsPath: file } = poster as ImageMetadata & { fsPath: string };
  // The ending stays in the name, because arm.jpg and arm.webp may be different pictures.
  const name = basename(file).replaceAll('.', '-');
  return { name, file, url: `/preview/${name}.jpg` };
}

// What scripts/repos.mjs last learned from GitHub. A repository that visitors cannot open gets no link.
const repos: Record<string, { language?: string | null; changed?: string; missing?: boolean }> = stored;
export function repoFor(entry: Work) {
  const name = entry.data.repo;
  if (!name || repos[name]?.missing) return undefined;
  const { language, changed } = repos[name] ?? {};
  const facts = [entry.data.language ?? language, changed && `last changed in ${formatMonth(changed)}`].filter(Boolean).join(', ');
  return { url: `https://github.com/${name}`, facts };
}

// The files of an entry's video, which src/pages/media serves.
export function videoFor({ id, data }: { id: string; data: { video?: string } }) {
  if (!data.video) return undefined;
  const sources = sourcesFor(basename(data.video));
  if (!sources) throw new Error(`${id} names a video that does not exist: ${data.video}`);
  return sources;
}

export const formatDay = (day: Date) =>
  new Intl.DateTimeFormat('en-AU', { dateStyle: 'long', timeZone: 'UTC' }).format(day);

export function formatMonth(value: string) {
  const [year, month] = value.split('-');
  if (!month) return year;
  return new Intl.DateTimeFormat('en-AU', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(`${year}-${month}-01`),
  );
}

export function period(start: string, end?: string) {
  if (!end) return `From ${formatMonth(start)}`;
  return start === end ? formatMonth(start) : `${formatMonth(start)} to ${formatMonth(end)}`;
}
