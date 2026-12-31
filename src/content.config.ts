import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/data/blog' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().max(70).optional(),
    description: z.string(),
    date: z.coerce.date(),
    lastModified: z.coerce.date().optional(),
    author: z.string(),
    authorUrl: z.string().optional(),
    category: z.string(),
    image: z.string(),
    imageAlt: z.string(),
    imagePosition: z.string().optional(),
    keywords: z.array(z.string()),
    faq: z.array(z.object({ question: z.string(), answer: z.string() })).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
