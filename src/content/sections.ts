/**
 * Content schema for page sections.
 * A page (src/content/pages/*.yaml) is a list of sections. Each section has a `type`
 * that maps to one block in src/components/blocks/. Blocks take their props from here,
 * so content and components can't drift apart.
 */
import { z } from 'astro/zod';
import type { SchemaContext } from 'astro:content';

const action = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
  variant: z.enum(['primary', 'secondary']).default('primary'),
});

const item = z.object({
  title: z.string().min(1),
  text: z.string().min(1),
});

const field = z.object({
  name: z.string().regex(/^[a-z][a-zA-Z0-9]*$/, 'Use camelCase field names'),
  label: z.string().min(1),
  /** `game` renders a dropdown of available games (Disc Rescue specific). */
  type: z.enum(['text', 'email', 'tel', 'textarea', 'game']).default('text'),
  required: z.boolean().default(false),
  autocomplete: z.string().optional(),
  placeholder: z.string().optional(),
  hint: z.string().optional(),
});

export const makeSectionSchema = (image: SchemaContext['image']) =>
  z.discriminatedUnion('type', [
    /** Big opening section with the page's h1. */
    z.object({
      type: z.literal('hero'),
      eyebrow: z.string().optional(),
      heading: z.string().min(1),
      lead: z.string().optional(),
      actions: z.array(action).default([]),
      image: z.object({ src: image(), alt: z.string() }).optional(),
    }),
    /** Simple page title + intro line, for inner pages (h1). */
    z.object({
      type: z.literal('intro'),
      heading: z.string().min(1),
      lead: z.string().optional(),
    }),
    /** Text section: a story, "about", rules. Optional highlight cards. */
    z.object({
      type: z.literal('prose'),
      eyebrow: z.string().optional(),
      heading: z.string().min(1),
      paragraphs: z.array(z.string().min(1)).default([]),
      highlights: z.array(item).default([]),
      tone: z.enum(['plain', 'surface']).default('plain'),
    }),
    /** Numbered "how it works" steps. */
    z.object({
      type: z.literal('steps'),
      heading: z.string().min(1),
      lead: z.string().optional(),
      items: z.array(item).min(1),
    }),
    /** A few newest available games, with a link to the catalog. */
    z.object({
      type: z.literal('gamesPreview'),
      heading: z.string().min(1),
      lead: z.string().optional(),
      limit: z.number().int().positive().default(3),
      action: action.optional(),
    }),
    /** Full game catalog with platform filter. */
    z.object({
      type: z.literal('catalog'),
      emptyText: z.string().default('No games right now. Check back soon!'),
    }),
    /** Call to action banner. */
    z.object({
      type: z.literal('cta'),
      heading: z.string().min(1),
      text: z.string().optional(),
      actions: z.array(action).min(1),
    }),
    /** Contact-style form. `endpoint: null` = not connected yet (shows a notice instead of sending). */
    z.object({
      type: z.literal('form'),
      formId: z.string().min(1),
      heading: z.string().optional(),
      lead: z.string().optional(),
      endpoint: z.string().nullable().default(null),
      fields: z.array(field).min(1),
      submitLabel: z.string().default('Send'),
      successMessage: z.string().default("Thanks! I'll get back to you soon."),
      consent: z
        .object({ text: z.string(), linkLabel: z.string(), href: z.string() })
        .optional(),
    }),
  ]);

export type Section = z.infer<ReturnType<typeof makeSectionSchema>>;
export type SectionOf<T extends Section['type']> = Extract<Section, { type: T }>;
export type FormField = z.infer<typeof field>;
export type Action = z.infer<typeof action>;
