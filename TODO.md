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
- [x] Booking phone (public; a stand-in for now, in `content/profile.json`)
- [x] TikTok and YouTube links
- [ ] Set up his Instagram, then paste its address into the empty Instagram `url` under `links`. Its card stays hidden until then

Other files
- [x] Bio: `content/about.md`
- [x] Videos, best one first: `content/videos.json`
- [x] Music: `content/music.json`, with recordings in `audio/`
- [ ] Optional: put the "Alto Solo" video on YouTube and use that link, so it shows a picture instead of a black box
- [ ] Optional: quotes and past gigs, `content/quotes.json` (the section stays hidden while empty)

## Photo and logo

Put the files in `content/photos/` and their names in `content/profile.json`.
- [x] Alto and soprano photos
- [ ] Photos of his own tenor. The King Super 20 there now is a stand-in from Flickr: replace `tenor-sax.png` and `tenor-sax-closeup.png`, then delete the tenor's `credit` in `content/profile.json`
- [x] Hero photo, portrait shape, plus a short description in `photoAlt`
- [x] Logo, or set `logo` to `""` to show just the name

## Decisions

- [x] Pick a color scheme: Midnight and brass (`theme` in `content/site.json`)
- [x] Color selector: hidden (`showThemePicker` in `content/site.json`)
- [x] Hero background: his own horn, selector hidden (`heroBackground` and `showBackgroundPicker` in `content/site.json`)

## Launch

- [x] Merge the `nextjs` branch into `main` and push (this updates the live site)
- [ ] Check https://sawyersax.com and https://www.sawyersax.com on a phone and a computer
- [x] Confirm **Enforce HTTPS** is on in the repository's Pages settings
- [ ] Play both tracks and all three videos on a phone
- [ ] Send a test booking from a phone and a computer, to check that the email draft opens and arrives at the booking address
- [x] Run `npm run placeholders` and get "No placeholders left", which also lets search engines list the site
- [ ] Add the site to Google Search Console and submit `https://sawyersax.com/sitemap.xml`, to get listed sooner
