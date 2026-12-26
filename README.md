# sawyersax.com

A one-page booking site for a saxophonist. Next.js (App Router) + TypeScript + Tailwind CSS v4, exported as plain HTML/CSS/JS and hosted on GitHub Pages.

```bash
npm install
npm run dev            # http://localhost:3000
npm run build          # static site written to ./out
npm run lint
npm test
npm run placeholders   # lists content still to be filled in
```

Needs Node 22.23.4 or newer.

## Change the content

Edit the files, then push to `main`. The site republishes itself.

| What | Where |
|---|---|
| Name, phone, booking email, city, social links, pitch, instruments, styles, event types, photo and logo names | `content/profile.json` |
| Bio (Markdown) | `content/about.md` |
| Videos (YouTube or full TikTok links); the first one is the large one | `content/videos.json` |
| Music (YouTube, Spotify or Apple Music links, or files in `audio/`) | `content/music.json` |
| Quotes and past gigs; hidden while empty | `content/quotes.json` |
| Color scheme, and whether visitors see the selector | `content/site.json` |
| Photos and logo files | `content/photos/` |

- Text in `[square brackets]` is a placeholder. While any remain, the page asks search engines not to list it.
- **Shared details:** change the name, phone, email, city, region, styles or event types once in `content/profile.json` and the whole site follows. To use one in other text, such as the bio or a video note, write its key in curly brackets: `{name}`, `{phone}`, `{email}`, `{city}`, `{region}`, `{area}`, `{styles}`, `{eventTypes}`. Lists come out as "jazz, blues and hip-hop". A misspelled key stops the build and says which one.
- **Social links:** leave a link's `url` empty (`""`) to hide its card, and fill it in to bring the card back.
- Videos and links that cannot be used are skipped; the build prints a warning for videos and music.
- **Photo and logo:** put the file in `content/photos/` and its name in `content/profile.json`, such as `"photo": "stage.jpg"`. JPG, PNG, WebP and SVG work; convert iPhone HEIC photos first. Smaller copies are made automatically. While `npm run dev` is running, run `npm run photos` after adding a file. Leave a name empty (`""`) to do without it. Each instrument has a `photos` list, such as `["alto-sax.png", "alto-sax-closeup.png"]`: the first shows on the page and all of them open in its gallery. PNGs with a transparent background look best there. For a borrowed photo, add a `credit` as the tenor has, and delete it when you swap in your own.
- **Videos:** a TikTok link must be the full address, like `https://www.tiktok.com/@name/video/123`; short `vm.tiktok.com` links do not work. TikTok videos show a black box until someone presses play, while YouTube videos show their own picture.
- **Audio files:** put the recording in `audio/` and its path in `content/music.json`, such as `"url": "audio/song.m4a"`. M4A and MP3 work. Visitors can download the file under the name you give it, so start names with `sawyersax_`. While `npm run dev` is running, run `npm run photos` after adding a file. Two ways to make an M4A, using `brew install ffmpeg yt-dlp`:
  - From another audio file, such as OPUS or WAV: `ffmpeg -i song.opus -c:a aac -b:a 160k audio/sawyersax_song.m4a`
  - From one of his TikToks, as long as the sound is his own playing: `yt-dlp -x --audio-format m4a -o "audio/sawyersax_song.%(ext)s" "https://www.tiktok.com/@name/video/123"`
- **Icons:** the browser tab and home screen icons are separate files and do not change with the logo: `favicon.ico`, `icon.svg` and `apple-icon.png` in `src/app/`, and the `icon-*.png` files in `public/`.
- **Spotlight on the main photo:** `spotlight` in `content/profile.json` says where the performer's feet are, in percent from the photo's left (`x`) and top (`y`). Change it when you change the photo. The light shines behind the photo, so use a PNG cut-out with a transparent background, 4:5 in shape.
- **Search description:** `searchDescription` in `content/profile.json` is what search engines and link previews can show. Leave it empty to use the pitch.
- **Link previews:** `sharePhoto` is the picture shown when someone shares the site. Leave it empty to use the main photo.
- **Colors:** set `theme` in `content/site.json` to `brass`, `copper` or `midnight`. Set `showThemePicker` to `false` to remove the selector and give everyone that theme. The colors themselves are in `src/lib/themes.ts`.
- **Hero background:** set `heroBackground` in `content/site.json` to `none`, `curtain`, `lights`, `skyway`, `horn` or `deco`. Set `showBackgroundPicker` to `false` to remove the selector and give everyone that background. They show only in the `midnight` theme. The pictures are in `public/hero/`.

## Hosting

The repository owner sets **Settings > Pages > Source** to **GitHub Actions** and the custom domain on the same screen. DNS records at the domain registrar:

| Type | Name | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | sawyermarcusbmx.github.io |
