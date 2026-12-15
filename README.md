# Disc Rescue

A one-for-one video game swap shelf in Stockholm: give a physical game, take one from the shelf.

- **Live:** https://disc-rescue.yevheniipodkorytov.workers.dev
- **Edit content:** https://disc-rescue.yevheniipodkorytov.workers.dev/admin/ (Sveltia CMS)

Static site: **Astro 7 + Tailwind 4**, content edited in **Sveltia CMS**, hosted on **Cloudflare Workers** (static assets only, no server code). The request form posts to **Web3Forms**, which emails the owner.

## Run it locally

Needs Node 24 (see `.node-version`).

```sh
npm install
npm run dev       # http://localhost:4321
npm run check     # type-check .astro and .ts files
npm run build     # static build into ./dist
npm run preview   # build + serve ./dist with Wrangler, like production
```

If the dev server shows stale content after a schema change, stop it, delete `.astro/data-store.json` and `node_modules/.astro/data-store.json`, and run `npx astro dev --force`.

## Deploy

Push to `main`. Cloudflare Workers Builds builds the site and publishes it in about 1–3 minutes. The CMS also commits to `main`, so every save in the admin panel is a deploy.

`wrangler.jsonc` serves `./dist` as static assets and uses our own `404.html` for unknown URLs. `npm run deploy` deploys by hand (needs `wrangler login`); normally you don't need it.

## Where things are

```text
src/
  config.ts              site URL, locale, theme colour, Web3Forms endpoint + key
  content.config.ts      content collections (which files, which schema)
  content/
    schemas.ts           zod schemas for every block (hero, steps, form...)
    pages/*.yaml         one file per page: home, games, request, donate, privacy, 404
    games/<slug>/        one folder per game: index.md + its photos
    site.json            name, contact, logo, menu, SEO defaults
    ui.json              small texts on buttons and messages
  components/blocks/     one Astro component per block type
  pages/                 routes; each page reads its YAML and renders blocks in a fixed order
  pages/sitemap.xml.ts   sitemap (no package)
  pages/robots.txt.ts    robots.txt
  lib/                   helpers (content loading, schema helpers, platforms list, basket)
  styles/theme.css       design tokens (Tailwind @theme): colours, fonts, radii
public/
  admin/config.yml       what the client can edit in the CMS
  admin/index.html       loads Sveltia CMS (pinned to major version 5)
  uploads/               site-wide images uploaded through the CMS
```

## Content rules

- **Pages have a fixed shape.** The client edits text and images; the blocks on a page, their order, links and form fields are set in code. Nothing done in the CMS can break the layout.
- **A new content field needs three changes**, or the CMS and the site disagree:
  1. the zod schema in `src/content/schemas.ts` (or `content.config.ts`),
  2. the content file(s) in `src/content/`,
  3. the CMS field in `public/admin/config.yml`.
- **Optional fields** use the `optional()` / `optionalText()` helpers from `src/lib/schema.ts`, so an empty box in the CMS simply hides that part.
- **Platforms** live in one list, `src/lib/platforms.ts`. Change it there and in the `platform` options in `config.yml`.

## CMS login

Editors sign in with a username and password through **Sveltia CMS Additions**, a small Worker in Cloudflare (`base_url` in `public/admin/config.yml`). It holds the users and talks to GitHub through a GitHub App installed on this repo only. Editors don't need a GitHub account. Users are managed in the CMS under **Administration**.

## Services and keys

| Service | Used for | Where configured |
|---|---|---|
| Cloudflare Workers | hosting + builds | `wrangler.jsonc`, Cloudflare dashboard |
| Sveltia CMS Additions | CMS sign-in | `public/admin/config.yml` (`base_url`) |
| Web3Forms | request form → email | `src/config.ts` (the access key is public by design) |

No secrets are stored in this repo.
