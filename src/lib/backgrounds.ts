import { asset } from "./site.ts";

/**
 * Pictures behind the hero. Each needs `<id>-wide.webp` and `<id>-tall.webp` in public/hero/;
 * the tall one is for phones. They are painted in the midnight colors, so other themes stay plain.
 */
export const backgrounds = {
  none: "Plain",
  curtain: "Stage curtain",
  lights: "Club lights",
  skyway: "Skyway at night",
  horn: "His own horn",
  deco: "Art deco rays",
} as const;

export type BackgroundId = keyof typeof backgrounds;
export const backgroundIds = Object.keys(backgrounds) as BackgroundId[];
export const BACKGROUND_KEY = "sawyersax-background";

export function isBackgroundId(value: unknown): value is BackgroundId {
  return typeof value === "string" && Object.hasOwn(backgrounds, value);
}

/** Browsers download only the picture whose rule applies, so unused ones cost nothing. */
export function backgroundCss(ids: readonly BackgroundId[]): string {
  const rule = (id: BackgroundId, shape: string) =>
    `[data-theme="midnight"][data-background="${id}"] .hero-picture{background-image:url("${asset(`/hero/${id}-${shape}.webp`)}")}`;
  const used = ids.filter((id) => id !== "none");
  if (!used.length) return "";
  return `${used.map((id) => rule(id, "tall")).join("")}@media (min-width:64rem){${used.map((id) => rule(id, "wide")).join("")}}`;
}

/** Applies a saved choice before the first paint. */
export const backgroundScript = `try{var b=localStorage.getItem(${JSON.stringify(BACKGROUND_KEY)});if(${JSON.stringify(backgroundIds)}.includes(b))document.documentElement.dataset.background=b}catch{}`;
