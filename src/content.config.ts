import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    order: z.number(),
    eyebrow: z.string(),
    title: z.string(),
    caseTitle: z.string(),
    summary: z.string(),
    period: z.string(),
    role: z.string(),
    diagram: z.enum(['rollback', 'risk', 'intake']),
    diagramCaption: z.string(),
  }),
});

export const collections = { work };
