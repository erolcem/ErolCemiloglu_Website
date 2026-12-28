import { defineCollection, type ImageFunction } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const month = z.string().regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/, 'Write a year, or a year and month such as 2025-03, in quotes.');

// What only Erol can supply. `npm run dev` shows these; the published pages never do.
const needs = z.array(z.string()).default([]);

// A still picture with its words, and a video that takes its place once it plays.
const picture = (image: ImageFunction) => ({
  poster: image().optional(),
  alt: z.string().optional(),
  caption: z.string().optional(),
  video: z.string().regex(/^\.\.\/\.\.\/assets\/media\/[^/]+\.mp4$/, 'Write the video as ../../assets/media/name.mp4.').optional(),
});
const described = (data: { poster?: unknown; alt?: string; caption?: string; video?: string }) =>
  data.poster ? !!(data.alt && data.caption) : !data.video;
const undescribed = 'A picture needs `alt` and `caption` as well, and a video needs a picture.';

// A year alone may stand for any of its months, so only the part that both dates give is compared.
const inOrder = ({ start, end }: { start: string; end?: string }) => {
  const shared = Math.min(start.length, end?.length ?? 0);
  return !end || end.slice(0, shared) >= start.slice(0, shared);
};
const reversed = { message: 'The end lies before the start.', path: ['end'] };

const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  // A project needs only a title, a summary, a date and an order. It gets a page of its own
  // once there is text below the front matter, and fills the viewer on Home once it has a picture.
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        // One or two sentences: shown in lists, search results and shared links.
        summary: z.string().max(200),
        start: month,
        end: month.optional(),
        // Position in the lists, from 1. The first is the one that Home shows when it opens.
        order: z.number(),
        // Whether Home shows it. Work lists every project.
        home: z.boolean().default(true),
        role: z.string().optional(),
        ...picture(image),
        // What came of it, in a few words, such as "Won the hackathon".
        result: z.string().max(60).optional(),
        // A measured result, drawn as bars. `basis` says what the measurement rests on.
        measure: z
          .object({
            what: z.string(),
            unit: z.string(),
            basis: z.string(),
            values: z.array(z.object({ label: z.string(), value: z.number().positive() })).min(2),
          })
          .optional(),
        // Three parts of the project's page, in plain paragraphs. Each appears, under its own heading, once it is written.
        part: z.string().optional(),
        outcome: z.string().optional(),
        trouble: z.string().optional(),
        // The stages of the system in order, drawn as a diagram.
        stages: z.array(z.object({ name: z.string(), detail: z.string() })).default([]),
        tools: z.array(z.string()).default([]),
        // A public repository on GitHub, as owner/name.
        repo: z.string().regex(/^[\w.-]+\/[\w.-]+$/, 'Write the repository as owner/name.').optional(),
        // The main language, for a repository whose language GitHub names wrongly.
        language: z.string().optional(),
        links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
        // A draft appears in `npm run dev` only.
        draft: z.boolean().default(false),
        needs,
      })
      .refine(described, undescribed)
      .refine(inOrder, reversed),
});

const experience = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/experience' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        organisation: z.string(),
        // The organisation's own home page. Its name then links there.
        website: z.url({ protocol: /^https$/ }).optional(),
        section: z.enum(['Positions', 'Teaching', 'Publications', 'Education']),
        start: month,
        end: month.optional(),
        ...picture(image),
        draft: z.boolean().default(false),
        needs,
      })
      .refine(described, undescribed)
      .refine(inOrder, reversed),
});

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        // Without one, the first words of the text serve.
        summary: z.string().max(200).optional(),
        // The project that the post is about, by the name of its file. Each then links to the other.
        project: z.string().optional(),
        date: z.coerce.date(),
        ...picture(image),
        draft: z.boolean().default(false),
        needs,
      })
      .refine(described, undescribed),
});

// The heading, description and text of each page. The menu takes its words from the headings.
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({ title: z.string(), description: z.string().max(200), needs }),
});

export const collections = { work, experience, posts, pages };
