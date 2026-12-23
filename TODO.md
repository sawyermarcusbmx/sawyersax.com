# TODO

What's left before the site is finished. `npm run placeholders` lists every `[placeholder]` still in `content/`; how to edit each file is in `README.md`.

## Content

`content/profile.json`
- [x] Artist name
- [x] One-line pitch
- [x] Instruments
- [x] Styles played
- [x] Event types (these also fill the booking form's menu)
- [x] Home base and travel range
- [x] Booking email (public, so use a dedicated address)
- [ ] Booking phone (public)

Other files
- [x] Bio: `content/about.md`
- [ ] Videos, best one first: `content/videos.json`
- [ ] Music links: `content/music.json`
- [ ] Instagram, TikTok and YouTube links: `content/links.json`
- [ ] Optional: quotes and past gigs, `content/quotes.json` (the section stays hidden while empty)

## Photo and logo

Put the files in `content/photos/` and their names in `content/profile.json`.
- [x] Alto and soprano photos
- [ ] Tenor photo, then its file name in the tenor's `photos` list
- [x] Hero photo, portrait shape, plus a short description in `photoAlt`
- [ ] Logo, or set `logo` to `""` to show just the name

## Decisions

- [x] Pick a color scheme: Midnight and brass (`theme` in `content/site.json`)
- [x] Color selector: hidden (`showThemePicker` in `content/site.json`)

## Launch

- [x] Merge the `nextjs` branch into `main` and push (this updates the live site)
- [ ] Check https://sawyersax.com and https://www.sawyersax.com on a phone and a computer
- [ ] Confirm **Enforce HTTPS** is on in the repository's Pages settings
- [ ] Send a test booking from a phone and a computer, to check that the email draft opens
- [ ] Run `npm run placeholders` and get "No placeholders left", which also lets search engines list the site
