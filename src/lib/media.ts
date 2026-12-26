import { webUrl } from './content.ts';

export interface Media {
  service: 'YouTube' | 'TikTok' | 'Spotify' | 'Apple Music';
  /** Address for the in-page player. */
  embed: string;
  /** Player height in px; null means a 16:9 video. */
  height: number | null;
  /** YouTube video id, when there is one, for its thumbnail. */
  videoId: string | null;
  url: string;
}

const VIDEO_ID = /^[\w-]{11}$/;
const LIST_ID = /^[\w-]{10,}$/;

function parseYouTube(url: URL, host: string): Media | null {
  const parts = url.pathname.split('/').filter(Boolean);
  let id: string | null = null;
  if (host === 'youtu.be') id = parts[0] ?? null;
  else if (parts[0] === 'watch') id = url.searchParams.get('v');
  else if (['shorts', 'live', 'embed'].includes(parts[0] ?? '')) id = parts[1] ?? null;

  const base = 'https://www.youtube-nocookie.com/embed/';
  if (id && VIDEO_ID.test(id)) {
    return { service: 'YouTube', embed: `${base}${id}?rel=0`, height: null, videoId: id, url: url.href };
  }
  const list = url.searchParams.get('list');
  if (parts[0] === 'playlist' && list && LIST_ID.test(list)) {
    return { service: 'YouTube', embed: `${base}videoseries?list=${list}`, height: null, videoId: null, url: url.href };
  }
  return null;
}

/** Turns a pasted link into a playable item, or null if it cannot be played here. */
export function parseMedia(value: unknown): Media | null {
  const href = webUrl(value);
  if (!href) return null;
  const url = new URL(href);
  const host = url.hostname.replace(/^(www|m|music)\.(?=youtube)/, '').replace(/^www\./, '');

  if (['youtube.com', 'youtu.be', 'youtube-nocookie.com'].includes(host)) return parseYouTube(url, host);

  if (host === 'tiktok.com') {
    const id = url.pathname.match(/^\/@[\w.-]+\/video\/(\d+)\/?$/)?.[1];
    if (!id) return null;
    return { service: 'TikTok', embed: `https://www.tiktok.com/player/v1/${id}?rel=0`, height: null, videoId: null, url: href };
  }

  if (host === 'open.spotify.com') {
    const match = url.pathname.match(/^\/(?:intl-[\w-]+\/)?(track|album|playlist|artist|episode)\/(\w+)/);
    if (!match) return null;
    const [, kind, id] = match;
    return {
      service: 'Spotify',
      embed: `https://open.spotify.com/embed/${kind}/${id}`,
      height: kind === 'track' ? 152 : 352,
      videoId: null,
      url: href,
    };
  }

  if (host === 'music.apple.com' && /\/(album|playlist|song)\//.test(url.pathname)) {
    const single = url.searchParams.has('i') || url.pathname.includes('/song/');
    return {
      service: 'Apple Music',
      embed: `https://embed.music.apple.com${url.pathname}${url.search}`,
      height: single ? 175 : 450,
      videoId: null,
      url: href,
    };
  }
  return null;
}
