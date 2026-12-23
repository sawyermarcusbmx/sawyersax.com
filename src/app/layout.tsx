import "@fontsource-variable/bodoni-moda/index.css";
import "@fontsource-variable/bodoni-moda/wght-italic.css";
import "@fontsource-variable/figtree/index.css";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { loadContent, loadSite } from "@/lib/load";
import { absolute } from "@/lib/site";
import { themeCss, themes, themeScript } from "@/lib/themes";

export function generateMetadata(): Metadata {
  const { name, instrument, description: summary, photo, sharePhoto, draft } = loadContent();
  const title = instrument ? `${name} | ${instrument}` : name;
  const description = summary || `${name}, saxophonist. Watch, listen and book.`;
  const shared = sharePhoto ?? photo;
  const share = shared && shared !== "placeholder" ? shared.share : null;
  return {
    title,
    description,
    alternates: { canonical: absolute("/") },
    robots: draft ? { index: false } : undefined,
    openGraph: { type: "website", title, description, url: absolute("/"), images: [absolute(share ?? "/share.png")] },
    twitter: { card: "summary_large_image" },
  };
}

export function generateViewport(): Viewport {
  return { themeColor: themes[loadSite().theme].page };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  const { theme, showThemePicker } = loadSite();
  return (
    // The script below may change data-theme before React starts.
    <html lang="en" data-theme={theme} className="antialiased" suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss }} />
        {showThemePicker && <script dangerouslySetInnerHTML={{ __html: themeScript }} />}
      </head>
      <body className="font-sans text-[1.0625rem] leading-relaxed">{children}</body>
    </html>
  );
}
