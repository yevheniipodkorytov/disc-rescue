import { defineCollection, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import {
  catalogSchema,
  ctaSchema,
  emailCtaSchema,
  formSchema,
  gamesPreviewSchema,
  heroSchema,
  introSchema,
  proseSchema,
  seoSchema,
  stepsSchema,
} from './content/schemas';
import { PLATFORMS } from './lib/platforms';
import { optional, optionalText } from './lib/schema';

/**
 * One collection per page, each loading a single YAML file from src/content/pages/.
 * Every page has a fixed shape: the client edits what's inside, not the structure.
 */
const page = <T extends z.ZodRawShape>(file: string, shape: (image: SchemaContext['image']) => T) =>
  defineCollection({
    loader: glob({ pattern: `${file}.yaml`, base: './src/content/pages' }),
    schema: ({ image }) => z.object({ seo: seoSchema, ...shape(image) }),
  });

const home = page('home', (image) => ({
  hero: heroSchema(image),
  story: proseSchema,
  steps: stepsSchema,
  gamesPreview: gamesPreviewSchema,
  cta: ctaSchema,
}));

const gamesPage = page('games', () => ({
  intro: introSchema,
  catalog: catalogSchema,
}));

const request = page('request', () => ({
  intro: introSchema,
  form: formSchema,
}));

const donate = page('donate', () => ({
  intro: introSchema,
  steps: stepsSchema,
  email: emailCtaSchema,
  info: proseSchema,
}));

const privacy = page('privacy', () => ({
  intro: introSchema,
  sections: z.array(proseSchema).min(1),
}));

const notFound = page('404', () => ({
  intro: introSchema,
}));

/**
 * Game discs: one folder per game, e.g. games/spider-man-2/index.md with its photos
 * next to it. The text below the frontmatter is the description.
 */
const games = defineCollection({
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/games',
    generateId: ({ entry }) => entry.replace(/\/index\.md$/, ''),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string().trim().min(1),
      platform: z.enum(PLATFORMS),
      condition: z.enum(['Like new', 'Good', 'Well loved']),
      status: z.enum(['available', 'reserved', 'given']).default('available'),
      /** PEGI age rating. */
      pegi: optional(
        z.coerce.number().pipe(z.union([z.literal(3), z.literal(7), z.literal(12), z.literal(16), z.literal(18)])),
      ),
      genre: optionalText(),
      /** First photo is the cover. */
      photos: optional(z.array(z.object({ src: image(), alt: optionalText() }))).transform((v) => v ?? []),
      /** Date added to the shelf; newest show first. */
      added: z.coerce.date(),
    }),
});

export const collections = { home, gamesPage, request, donate, privacy, notFound, games };
