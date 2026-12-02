import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { makeSectionSchema } from './content/sections';
import { optional, optionalText } from './lib/schema';

/**
 * Site pages: one YAML file per page. `home.yaml` is "/", `donate.yaml` is "/donate/",
 * `404.yaml` is the "page not found" page.
 */
const pages = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/pages' }),
  schema: ({ image }) =>
    z.object({
      /** SEO/page title. Leave out on the home page. */
      title: optionalText(),
      description: optional(z.string().trim().max(200)),
      noindex: z.boolean().default(false),
      sections: z.array(makeSectionSchema(image)).min(1),
    }),
});

/**
 * Game discs. One Markdown file per disc; the text below the frontmatter is the description.
 * Put the photo next to the file, e.g. `spider-man-2.md` + `spider-man-2.jpg`.
 */
const games = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/games' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      platform: z.enum(['PS4', 'PS5']),
      condition: z.enum(['Like new', 'Good', 'Well loved']),
      status: z.enum(['available', 'reserved', 'given']).default('available'),
      /** PEGI age rating. */
      pegi: optional(z.coerce.number().pipe(z.union([z.literal(3), z.literal(7), z.literal(12), z.literal(16), z.literal(18)]))),
      genre: optionalText(),
      photo: optional(image()),
      photoAlt: optionalText(),
      /** Date added to the shelf; newest show first. */
      added: z.coerce.date(),
    }),
});

export const collections = { pages, games };
