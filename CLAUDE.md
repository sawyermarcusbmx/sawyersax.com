# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

One-page booking site for a saxophonist; its main job is getting gigs. Next.js 16 (App Router, Turbopack) + React 19 + TypeScript + Tailwind v4, exported as static files to GitHub Pages. No backend. The owner edits content files by hand and pushes. `README.md` has the content recipes.

Next 16 has breaking changes. Read the relevant guide in `node_modules/next/dist/docs/` before writing Next-specific code.

## Commands

- `npm run dev`: http://localhost:3000
- `npm run build`: type-checks and writes `out/`; `npm start` does not work with a static export
- `npm run lint`: ESLint
- `npm test`: all tests, on Node's built-in runner (Node 22.23.4 or newer runs the TypeScript directly)
- `node --test --test-name-pattern='time zone' tests/lib.test.ts`: a single test by name
- `npm run photos`: rebuilds `public/photos/`; runs by itself before dev and build
- `npm run placeholders`: lists unfilled content; exits 1 if any remains
- `BASE_PATH=/sawyersax.com npm run build`: build as served from a github.io sub-address

## Architecture

**Content flow:** `content/` → `src/lib/load.ts` → `src/app/page.tsx` → one component per section. `load.ts` is the only file that reads `content/`. It uses `node:fs` at build time, so client components may import only its types. It cleans the data, skips links that cannot be used, and fails the build for a missing photo or unknown theme. Details used in more than one place live once in `profile.json`; other content refers to them as `{name}`, `{city}`, `{styles}` and so on (`fillDetails` in `src/lib/content.ts`). Never type them out again.

**Placeholders:** a string wholly wrapped in `[square brackets]` is unfilled content. It stays visible, and any one of them adds `noindex`. For `photo`, `logo` and each instrument's `photos`, brackets show a placeholder frame and an empty string removes the slot. The rule exists in both `src/lib/content.ts` and `scripts/placeholders.mjs`; keep them in step. Never replace placeholders with invented facts about the artist.

**Themes:** `src/lib/themes.ts` is the single source. The layout prints it as `--t-*` variables per `data-theme`, and `globals.css` maps those to Tailwind colors (`page`, `band`, `card`, `line`, `heading`, `body`, `accent`). Use those utilities, never fixed colors. `globals.css` paints alternate sections with `band` and the last one (booking) with `accent` (also Watch in `midnight`), by position in `<main>`, so sections must stay direct children. Adding a theme there adds it to the selector. The saved choice is applied by an inline script in `<head>` to avoid a flash. `showThemePicker: false` drops both the selector and that script. Keep palettes free of purple and wine tones; the owner asked for those to go.

**Hero backgrounds:** `src/lib/backgrounds.ts` works like the themes: a `data-background` attribute, a saved choice applied by an inline script, and `showBackgroundPicker: false` to drop both the selector and the script. The rules apply only in `midnight`, whose colors are painted into `public/hero/`.

**Scroll effects:** `ScrollReveal.tsx` plays `data-reveal` elements in once (`data-reveal="dots"` presses the fingering dots, `"light"` lights an instrument); the hero depth is CSS only, on a scroll timeline. Everything must stay visible without JavaScript and with reduced motion. The booking card slides in whole (`"right"`); nothing inside the form moves. Slide distances must be in pixels, not `vw`: iPhone Safari cuts the slide short when its address bar shrinks.

**Photos:** `scripts/photos.mjs` resizes `content/photos/` into the gitignored `public/photos/` with a `manifest.json` that `load.ts` reads. There is no image optimizer in a static export, so components use plain `<img>`.

**Base path:** the site must work at the domain root and on a sub-path. Wrap `public/` files in `asset()` or `absolute()` from `src/lib/site.ts`.

**Media:** `src/lib/media.ts` turns YouTube, TikTok, Spotify and Apple Music links into embed details. Players load only on click. A `music.json` `url` such as `audio/song.m4a` plays a file instead: `scripts/photos.mjs` copies `audio/` to the gitignored `public/audio/`.

**Booking form:** `src/lib/booking.ts` builds a `mailto:` link, with "Copy message" as the fallback. This was a deliberate choice over a form service.

**Imports between files in `src/lib/`** that tests reach need explicit `.ts` extensions, because Node runs them without a bundler.

## Publishing

Every push to `main` tests, lints, builds and publishes to the live domain. Work on a branch for anything unfinished.
