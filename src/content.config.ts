import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    // Stored as a plain "YYYY-MM-DD" string so URL/date handling never depends
    // on timezone-sensitive Date parsing (the old Jekyll permalinks are exact).
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    slug: z.string(),
    category: z.string(),
    image: z.string().optional(),
    // Pin a post to the home page's featured list. Lower numbers sort first.
    // Pinned posts replace the default "latest 3" there; the blog index stays
    // purely chronological.
    pinned: z.number().optional(),
    // When set, homepage/blog-index/RSS entries link straight to this external
    // writeup (e.g. a GitHub README) while keeping the permalink alive as a stub.
    externalUrl: z.string().url().optional(),
    // Keeps the permalink built (so inbound links never 404) while hiding the
    // entry from homepage Featured Posts, /blog, and RSS.
    unlisted: z.boolean().optional(),
  }),
});

export const collections = { blog };
