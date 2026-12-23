import type { MetadataRoute } from "next";
import { loadContent, loadSite } from "@/lib/load";
import { asset } from "@/lib/site";
import { themes } from "@/lib/themes";

export const dynamic = "force-static";

/** Name and icons for phones that save the site to the home screen. */
export default function manifest(): MetadataRoute.Manifest {
  const { name } = loadContent();
  const { page } = themes[loadSite().theme];
  return {
    name,
    short_name: name,
    start_url: asset("/"),
    display: "browser",
    background_color: page,
    theme_color: page,
    icons: [
      { src: asset("/icon-192.png"), sizes: "192x192", type: "image/png" },
      { src: asset("/icon-512.png"), sizes: "512x512", type: "image/png" },
      { src: asset("/icon-maskable.png"), sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
