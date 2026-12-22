import type { ImageMetadata } from 'astro';
import { text } from './content.ts';

const photos = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/uploads/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

/** Finds an uploaded photo by file name. Returns null when it is missing. */
export function findPhoto(value: unknown): ImageMetadata | null {
  const file = text(value).split('/').pop();
  if (!file) return null;
  return photos[`../assets/uploads/${file}`]?.default ?? null;
}
