/**
 * Site-wide settings the client can edit: name, logo, SEO defaults, menu, contact.
 * Content lives in src/content/site.json; this file validates it at build time,
 * so a broken value fails the build instead of shipping a broken site.
 */
import { z } from 'astro/zod';
import raw from '../content/site.json';
import { optional, optionalText } from './schema';

const link = z.object({
  label: z.string().trim().min(1),
  href: z.string().trim().min(1),
});

export const siteSchema = z.object({
  name: z.string().trim().min(1),
  tagline: z.string().trim().min(1),
  /** Default meta description, used when a page doesn't set its own. */
  description: z.string().trim().min(1).max(200),
  /** Logo file under /public, e.g. "/uploads/logo.svg". Empty = show the name only. */
  logo: optionalText(),
  /** Default social share image under /public, e.g. "/uploads/share.jpg". */
  ogImage: optionalText(),
  nav: z.array(link).min(1),
  contact: z.object({
    email: z.email(),
    phone: optionalText(),
    city: optionalText(),
  }),
  footerLinks: optional(z.array(link)).transform((v) => v ?? []),
});

export type Site = z.infer<typeof siteSchema>;

export const site: Site = siteSchema.parse(raw);

/** "+46 70 123 45 67" -> "tel:+46701234567" */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;
