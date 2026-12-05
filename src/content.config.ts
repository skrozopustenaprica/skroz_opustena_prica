import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const tekstovi = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tekstovi' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    opis: z.string().optional(),
    image: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

// Tekst "Ko smo mi?" na početnoj, može da se menja u Pages CMS-u.
const stranice = defineCollection({
  loader: glob({ pattern: 'ko-smo-mi.md', base: './src/content/stranice' }),
  schema: z.object({
    title: z.string(),
    zakljucak: z.string().optional(),
  }),
});

export const collections = { tekstovi, stranice };
