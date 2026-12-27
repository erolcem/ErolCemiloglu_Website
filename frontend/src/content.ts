import { getCollection } from 'astro:content';

const shown = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

export const getWork = async () =>
  (await getCollection('work', shown)).sort((a, b) => a.data.order - b.data.order);

export const getExperience = async () =>
  (await getCollection('experience', shown)).sort((a, b) => b.data.start.localeCompare(a.data.start));

const videos = import.meta.glob<string>('./assets/media/*.mp4', {
  eager: true,
  query: '?url',
  import: 'default',
});
export const videoFor = (id: string) => videos[`./assets/media/${id}.mp4`];

function formatMonth(value: string) {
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
