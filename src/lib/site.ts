export const siteUrl = process.env.SITE_URL || "https://sawyersax.com";
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Address of a file in public/. */
export const asset = (path: string) => `${basePath}${path}`;
/** Full address, for metadata. */
export const absolute = (path: string) => new URL(asset(path), siteUrl).href;
