import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { type BackgroundId, isBackgroundId } from "./backgrounds";
import { detailsFrom, fillDetails, hasPlaceholder, isPlaceholder, text, textList, webUrl } from "./content";
import { parseMedia } from "./media";
import { asset } from "./site";
import { isThemeId, type ThemeId } from "./themes";

// Reads content/ at build time, so only server components may import this file.

type Loose = Record<string, unknown>;
const read = (path: string) => readFileSync(join(process.cwd(), path), "utf8");
const json = (name: string): unknown => JSON.parse(read(`content/${name}.json`));
const object = (value: unknown): Loose => (value && typeof value === "object" ? (value as Loose) : {});
const rows = (value: unknown): Loose[] =>
  Array.isArray(value) ? value.filter((v): v is Loose => !!v && typeof v === "object") : [];

export interface Photo {
  src: string;
  sources: { src: string; width: number }[];
  share: string | null;
}
/** A photo, "placeholder" while the name is still in [brackets], or null when left empty. */
export type PhotoSlot = Photo | "placeholder" | null;

function photoSlot(field: string, value: unknown): PhotoSlot {
  const file = text(value);
  if (!file) return null;
  if (isPlaceholder(file)) return "placeholder";
  const photo = (JSON.parse(read("public/photos/manifest.json")) as Record<string, Photo>)[file];
  if (!photo) throw new Error(`content/profile.json: ${field} "${file}" is not in content/photos/. Run "npm run photos" if you just added it.`);
  return photo;
}

const percent = (value: unknown, fallback: number) =>
  typeof value === "number" && value >= 0 && value <= 100 ? value : fallback;

/** Credit line for borrowed photos, or null. */
function credit(value: unknown) {
  const c = object(value);
  const by = text(c.by);
  return by ? { by, note: text(c.note), href: webUrl(c.url), license: text(c.license), licenseHref: webUrl(c.licenseUrl), changes: text(c.changes) } : null;
}
export type Credit = NonNullable<ReturnType<typeof credit>>;

/** The address of a recording in audio/, or null when the value is not one. */
function recording(name: string, value: unknown) {
  const file = text(value).match(/^audio\/([^/]+\.(?:m4a|mp3))$/)?.[1];
  if (!file) return null;
  if (!existsSync(join(process.cwd(), "audio", file))) throw new Error(`content/${name}.json: "audio/${file}" does not exist.`);
  return asset(`/audio/${encodeURIComponent(file)}`);
}

/** Entries that cannot play are skipped; untouched placeholders stay visible. */
function playable(name: string, data: unknown) {
  return rows(data).flatMap((row) => {
    const item = { title: text(row.title) || "Untitled", note: text(row.note), media: parseMedia(row.url), audio: name === "music" ? recording(name, row.url) : null };
    if (item.media || item.audio || isPlaceholder(row.url)) return [item];
    console.warn(`content/${name}.json: skipped "${item.title}", its link cannot be played.`);
    return [];
  });
}
export type Playable = ReturnType<typeof playable>[number];

export function loadContent() {
  const facts = object(json("profile"));
  const raw = fillDetails({
    profile: facts,
    videos: json("videos"),
    music: json("music"),
    praise: object(json("quotes")),
    bio: read("content/about.md"),
  }, detailsFrom(facts));
  const { profile, praise } = raw;
  return {
    name: text(profile.name) || "Saxophonist",
    instrument: text(profile.instrument),
    pitch: text(profile.pitch),
    /** For search results and link previews; the pitch stands in when it is empty. */
    description: text(profile.searchDescription) || text(profile.pitch),
    logo: photoSlot("logo", profile.logo),
    photo: photoSlot("photo", profile.photo),
    sharePhoto: photoSlot("sharePhoto", profile.sharePhoto),
    photoAlt: text(profile.photoAlt),
    spotlight: { x: percent(object(profile.spotlight).x, 50), y: percent(object(profile.spotlight).y, 96) },
    instruments: rows(profile.instruments)
      .map((i) => ({ name: text(i.name), detail: text(i.detail), photos: textList(i.photos).map((p) => photoSlot("instrument photo", p)), credit: credit(i.credit) }))
      .filter((i) => i.name),
    styles: textList(profile.styles),
    eventTypes: textList(profile.eventTypes),
    area: text(profile.area),
    email: text(profile.email),
    phone: text(profile.phone),
    bio: raw.bio.trim(),
    videos: playable("videos", raw.videos),
    tracks: playable("music", raw.music),
    links: rows(profile.links)
      .filter((l) => text(l.label) && (webUrl(l.url) || isPlaceholder(l.url)))
      .map((l) => ({ label: text(l.label), href: webUrl(l.url) })),
    quotes: rows(praise.quotes)
      .map((q) => ({ quote: text(q.quote), from: text(q.from) }))
      .filter((q) => q.quote),
    gigs: textList(praise.gigs),
    /** True while any [placeholder] is left; keeps the page out of search results. */
    draft: hasPlaceholder(raw),
  };
}

export function loadSite(): { theme: ThemeId; showThemePicker: boolean; heroBackground: BackgroundId; showBackgroundPicker: boolean } {
  const site = object(json("site"));
  if (!isThemeId(site.theme)) throw new Error(`content/site.json: unknown theme "${String(site.theme)}".`);
  const heroBackground = site.heroBackground || "none";
  if (!isBackgroundId(heroBackground)) throw new Error(`content/site.json: unknown heroBackground "${String(heroBackground)}".`);
  return {
    theme: site.theme,
    showThemePicker: site.showThemePicker === true,
    heroBackground,
    showBackgroundPicker: site.showBackgroundPicker === true,
  };
}
