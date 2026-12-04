import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

// Publications: src/data/publications.yaml
const publications = defineCollection({
  loader: file('./src/data/publications.yaml'),
  schema: z.object({
    title: z.string(),
    authors: z.string(),
    journal: z.string(),
    year: z.number(),
    doi: z.string().optional(),
    url: z.string().optional(),
    preprint: z.string().optional(),
    code: z.string().optional(),
    image: z.string().optional(),
    summary: z.string().optional(),
    featured: z.boolean().default(false),
    selected: z.boolean().default(false),
    type: z.enum(['article', 'review', 'chapter', 'thesis']).default('article'),
  }),
});

// News: src/data/news.yaml
const news = defineCollection({
  loader: file('./src/data/news.yaml'),
  schema: z.object({
    date: z.coerce.date(),
    title: z.string(),
    link: z.string().optional(),
    tag: z.string().optional(),
  }),
});

export const collections = { publications, news };
