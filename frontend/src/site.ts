import { z } from 'astro/zod';
import details from './content/site.json';

// Facts that appear on every page. They live in src/content/site.json, where the form can edit them.
export const site = z
  .strictObject({
    name: z.string().min(1),
    role: z.string().min(1),
    place: z.string().min(1),
    github: z.url({ protocol: /^https$/ }),
    linkedin: z.url({ protocol: /^https$/ }),
    // While either of these is missing, no page mentions it.
    email: z.email().optional(),
    cv: z.string().regex(/^\/[^/]+\.pdf$/, 'Name a PDF file in public/, such as /cv.pdf.').optional(),
  })
  .parse(details);
