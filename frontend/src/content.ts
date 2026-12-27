import type { CollectionEntry } from 'astro:content';
import { getCollection } from 'astro:content';
import stored from './repos.json';

const shown = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

export const getWork = async () =>
  (await getCollection('work', shown)).sort((a, b) => a.data.order - b.data.order);

export const getExperience = async () =>
  (await getCollection('experience', shown)).sort((a, b) => b.data.start.localeCompare(a.data.start));

export type Work = CollectionEntry<'work'>;

// A project has a page of its own once something is written below its front matter.
export const pageFor = (entry: Work) => (entry.body?.trim() ? `/work/${entry.id}` : undefined);

// What scripts/repos.mjs last learned from GitHub. A repository that visitors cannot open gets no link.
const repos: Record<string, { language?: string | null; changed?: string; missing?: boolean }> = stored;
export function repoFor(entry: Work) {
  const name = entry.data.repo;
  if (!name || repos[name]?.missing) return undefined;
  const { language, changed } = repos[name] ?? {};
  const facts = [entry.data.language ?? language, changed && `last changed in ${formatMonth(changed)}`].filter(Boolean).join(', ');
  return { url: `https://github.com/${name}`, facts };
}

const videos = import.meta.glob<string>('./assets/media/*.mp4', {
  eager: true,
  query: '?url',
  import: 'default',
});
export function videoFor({ id, data }: { id: string; data: { video?: string } }) {
  if (!data.video) return undefined;
  const video = videos[data.video.replace('../../', './')];
  if (!video) throw new Error(`${id} names a video that does not exist: ${data.video}`);
  return video;
}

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
