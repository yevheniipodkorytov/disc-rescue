import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site: base }) =>
  new Response(`User-agent: *\nDisallow: /admin/\n\nSitemap: ${new URL('/sitemap.xml', base).href}\n`, {
    headers: { 'Content-Type': 'text/plain' },
  });
