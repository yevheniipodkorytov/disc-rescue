import type { APIRoute } from 'astro';
import { site } from '../lib/site';

/** Sitemap for search engines: home plus every page in the menu and footer (no dependency needed). */
export const GET: APIRoute = ({ site: base }) => {
  const paths = [...new Set(['/', ...site.nav.map((l) => l.href), ...site.footerLinks.map((l) => l.href)])].filter((p) =>
    p.startsWith('/'),
  );
  const urls = paths.map((p) => `  <url><loc>${new URL(p, base).href}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
