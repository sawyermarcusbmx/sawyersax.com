"use client";

import { useState } from "react";
import type { Playable } from "@/lib/load";

const row = "grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-1 py-5 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto]";

export function Track({ title, note, media }: Playable) {
  const [open, setOpen] = useState(false);
  const cells = (
    <>
      <span className="font-display text-xl font-medium leading-tight group-open:text-accent sm:text-2xl">{title}</span>
      <span className="col-span-2 row-start-2 text-body empty:hidden sm:col-span-1 sm:col-start-2 sm:row-start-1">{note}</span>
      <span className={`col-start-2 row-start-1 sm:col-start-3 ${media ? "text-accent" : "text-body"}`}>{media?.service ?? "Link needed"}</span>
    </>
  );
  if (!media) return <div className={`${row} border-b border-line`}>{cells}</div>;
  return (
    <details className="group border-b border-line" onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary className={`${row} cursor-pointer list-none hover:text-accent [&::-webkit-details-marker]:hidden`}>{cells}</summary>
      {/* Closing the row removes the player, which also stops the sound. */}
      {open && (
        <iframe
          src={media.embed}
          title={title}
          allow="autoplay; encrypted-media; clipboard-write; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          className={`block w-full rounded ${media.height ? "" : "aspect-video"}`}
          style={media.height ? { height: media.height } : undefined}
        />
      )}
      <a href={media.url} target="_blank" rel="noopener" className="inline-block pb-6 pt-4 text-accent underline underline-offset-4">Open in {media.service}</a>
    </details>
  );
}
