# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

One-page booking site for a saxophonist. Static Astro site, published to GitHub Pages; its main job is getting gigs. A non-developer edits the content through Pages CMS.

## Commands

Needs Node 22.23.4 or newer (tests rely on Node running TypeScript directly).

- `npm run dev`: dev server at http://localhost:4321
- `npm run build`: static build into `dist/`
- `npm run check`: Astro and TypeScript checks (there is no linter)
- `npm test`: all tests, using Node's built-in runner
- `node --test --test-name-pattern='time zone' tests/lib.test.ts`: a single test by name
- `npm run placeholders`: lists unfilled content; exits 1 if any remains
- `BASE_PATH=/sawyersax.com npm run build`: build as served from the temporary github.io address

## Architecture

**Content flow:** `src/data/*.json` → `src/pages/index.astro` → one component per section. `index.astro` is the only file that reads the data. It treats the JSON as untrusted, cleans it with `src/lib/`, drops unusable entries, hides empty sections (except About and Booking), and passes plain props down. A bad edit in the CMS should never break the build.

**Three places share the content shape.** When adding or renaming a field, change the JSON file, its form in `.pages.yml`, and the reading code in `index.astro` together.

**Placeholders:** a string wholly wrapped in `[square brackets]` is unfilled content. It stays visible on the page, and any one of them adds `noindex`. The rule exists in both `src/lib/content.ts` and `scripts/placeholders.mjs`; keep them in step. Never replace placeholders with invented facts about the artist.

**Photos** go in `src/assets/uploads/`, not `public/`, so Astro can resize them. The CMS stores `/uploads/<file>`, and `src/lib/photo.ts` matches on file name only. HEIC is not supported.

**Base path:** the site must work at both a sub-path (github.io) and the domain root. The deploy workflow sets `SITE_URL` and `BASE_PATH` from the GitHub Pages settings. Prefix links to `public/` files with `import.meta.env.BASE_URL`, as `Base.astro` does.

**Media:** `src/lib/media.ts` turns YouTube, Spotify and Apple Music links into embed details. Players are created only on click, so no third-party player loads with the page (YouTube thumbnails do).

**Booking form:** there is no backend. `src/lib/booking.ts` builds a `mailto:` link, with "Copy message" as the fallback for visitors without an email app. This was a deliberate choice over a form service.

**Imports in `src/lib/`** that tests reach must use explicit `.ts` extensions, because Node runs them without a bundler. `photo.ts` uses `import.meta.glob`, so it only works inside Astro.

## Publishing

Every push to `main` runs tests, builds and publishes, including saves made in Pages CMS, so pull before starting work. Pages must be enabled by the repository owner with Source set to GitHub Actions; the custom domain is set there too, so a `CNAME` file is not needed. First-time setup and DNS records are in `README.md`.
