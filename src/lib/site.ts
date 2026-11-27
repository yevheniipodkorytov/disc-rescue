/**
 * Site-wide settings (name, SEO defaults, nav, contact).
 * Content lives in src/content/site.json; this file validates it at build time,
 * so a typo in the JSON fails the build instead of shipping a broken site.
 */
import { z } from 'astro/zod';
import raw from '../content/site.json';

const link = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
});

export const siteSchema = z.object({
  name: z.string().min(1),
  tagline: z.string().min(1),
  /** Default meta description, used when a page doesn't set its own. */
  description: z.string().min(1).max(200),
  /** Production URL, used for canonical links and Open Graph. */
  url: z.url(),
  locale: z.string().default('en_GB'),
  /** Default social share image, path under /public (e.g. "/og.png"). */
  ogImage: z.string().nullable().default(null),
  nav: z.array(link).min(1),
  contact: z.object({
    email: z.email(),
    phone: z.string().nullable().default(null),
    city: z.string().nullable().default(null),
  }),
  footerLinks: z.array(link).default([]),
});

export type Site = z.infer<typeof siteSchema>;

export const site: Site = siteSchema.parse(raw);

/** "+46 70 123 45 67" -> "tel:+46701234567" */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;
