/**
 * Content schemas for the reusable blocks (src/components/blocks/).
 * Each page (src/content/pages/<page>.yaml) has a FIXED shape built from these blocks.
 * Clients edit the texts and images inside; the developer decides which blocks a page has.
 */
import { z } from 'astro/zod';
import type { SchemaContext } from 'astro:content';
import { optional, optionalText } from '../lib/schema';

type ImageFn = SchemaContext['image'];

const text = () => z.string().trim().min(1);

export const actionSchema = z.object({
  label: text(),
  href: text(),
  variant: z.enum(['primary', 'secondary']).default('primary'),
});

const itemSchema = z.object({ title: text(), text: text() });

/** Per-page SEO. Empty title on the home page = "Site name — tagline". */
export const seoSchema = z
  .object({
    title: optionalText(),
    description: optional(z.string().trim().max(200)),
  })
  .default({});

/** Big opening section with the page's h1. */
export const heroSchema = (image: ImageFn) =>
  z.object({
    eyebrow: optionalText(),
    heading: text(),
    lead: optionalText(),
    actions: z.array(actionSchema).default([]),
    /** Short labels shown next to the disc when there is no image (e.g. platforms). */
    labels: z.array(z.string()).default([]),
    image: optional(z.object({ src: image(), alt: z.string().default('') })),
  });

/** Page title + intro line for inner pages (h1). Optional buttons. */
export const introSchema = z.object({
  heading: text(),
  lead: optionalText(),
  actions: z.array(actionSchema).default([]),
});

/** Text section: a story, "about", rules. Optional highlight cards. */
export const proseSchema = z.object({
  eyebrow: optionalText(),
  heading: text(),
  paragraphs: z.array(text()).default([]),
  highlights: z.array(itemSchema).default([]),
});

/** Numbered "how it works" steps. */
export const stepsSchema = z.object({
  heading: text(),
  lead: optionalText(),
  items: z.array(itemSchema).min(1),
});

/** A few newest available games, with a link to the catalog. */
export const gamesPreviewSchema = z.object({
  heading: text(),
  lead: optionalText(),
  limit: z.coerce.number().int().positive().default(3),
  action: optional(actionSchema),
});

/** Full game catalog with platform filter. */
export const catalogSchema = z.object({
  emptyText: text().default('No games right now. Check back soon!'),
});

/** Call to action banner. */
export const ctaSchema = z.object({
  heading: text(),
  text: optionalText(),
  actions: z.array(actionSchema).min(1),
});

/**
 * "Write to me" box. The button opens the visitor's email app with the subject and
 * body filled in; the address comes from the site's contact details.
 */
export const emailCtaSchema = z.object({
  heading: text(),
  text: optionalText(),
  buttonLabel: text(),
  /** Text before the visible address, for people without an email app. */
  addressLabel: text(),
  subject: text(),
  body: optionalText(),
});

export const formFieldSchema = z.object({
  name: z.string().regex(/^[a-z][a-zA-Z0-9]*$/, 'Use camelCase field names'),
  label: text(),
  /** `game` renders a dropdown of available games (Disc Rescue specific). */
  type: z.enum(['text', 'email', 'tel', 'textarea', 'game']).default('text'),
  required: z.boolean().default(false),
  autocomplete: optionalText(),
  placeholder: optionalText(),
  hint: optionalText(),
});

/** Contact-style form. Delivery is set up in src/config.ts (`forms`). */
export const formSchema = z.object({
  formId: text(),
  heading: optionalText(),
  lead: optionalText(),
  fields: z.array(formFieldSchema).min(1),
  submitLabel: text().default('Send'),
  successMessage: text().default("Thanks! I'll get back to you soon."),
  consent: optional(z.object({ text: text(), linkLabel: text(), href: text() })),
});

export type Action = z.infer<typeof actionSchema>;
export type Hero = z.infer<ReturnType<typeof heroSchema>>;
export type Intro = z.infer<typeof introSchema>;
export type EmailCta = z.infer<typeof emailCtaSchema>;
export type Prose = z.infer<typeof proseSchema>;
export type Steps = z.infer<typeof stepsSchema>;
export type GamesPreview = z.infer<typeof gamesPreviewSchema>;
export type Catalog = z.infer<typeof catalogSchema>;
export type Cta = z.infer<typeof ctaSchema>;
export type FormField = z.infer<typeof formFieldSchema>;
export type Form = z.infer<typeof formSchema>;
