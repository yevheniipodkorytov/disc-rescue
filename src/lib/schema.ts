/**
 * Schema helpers that make content files CMS-friendly.
 * CMS editors save an emptied field as "" (or null) instead of leaving it out,
 * so optional fields treat "" / null as "not set".
 */
import { z } from 'astro/zod';

const blankToUndefined = (v: unknown) => (v === '' || v === null ? undefined : v);

/** Optional field where "" and null count as empty. */
export const optional = <T extends z.ZodType>(schema: T) => z.preprocess(blankToUndefined, schema.optional());

/** Optional text, trimmed. */
export const optionalText = () => optional(z.string().trim().min(1));

export { fill } from './schema-fill';
