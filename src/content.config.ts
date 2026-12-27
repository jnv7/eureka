import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const text = z.string().trim().min(1);

const activities = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/activities' }),
  schema: z.strictObject({
    title: text,
    theme: text,
    level: z.enum(['explore', 'investigate', 'deepen']),
    question: text,
    safety: z.array(text).min(1).optional(),
    materials: z.array(text).min(1).optional(),
    steps: z.array(text).min(1),
    observe: text,
    references: z
      .array(z.strictObject({ claim: text, source: text, url: z.url().optional() }))
      .min(1),
    components: z
      .array(z.strictObject({ id: text, config: z.record(z.string(), z.unknown()).default({}) }))
      .default([]),
  }),
});

export const collections = { activities };
