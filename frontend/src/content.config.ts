import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const month = z.string().regex(/^\d{4}(-\d{2})?$/, 'Write a year, or a year and month such as 2025-03, in quotes.');

// What only Erol can supply. `npm run dev` shows these; the published pages never do.
const needs = z.array(z.string()).default([]);

const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // One or two sentences: shown in lists, search results and shared links.
      summary: z.string().max(200),
      role: z.string(),
      start: month,
      end: month.optional(),
      // Position in the lists, from 1. The home page shows the first three.
      order: z.number(),
      // The still picture. A video of the same name beside it is used if there is one.
      poster: image(),
      alt: z.string(),
      caption: z.string(),
      tools: z.array(z.string()),
      links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
      // The stages of the system in order, drawn as a diagram.
      stages: z.array(z.object({ name: z.string(), detail: z.string() })).default([]),
      // A draft appears in `npm run dev` only.
      draft: z.boolean().default(false),
      needs,
    }),
});

const experience = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/experience' }),
  schema: z.object({
    title: z.string(),
    organisation: z.string(),
    section: z.enum(['Positions', 'Teaching', 'Publications', 'Education']),
    start: month,
    end: month.optional(),
    draft: z.boolean().default(false),
    needs,
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({ description: z.string().max(200), needs }),
});

export const collections = { work, experience, pages };
