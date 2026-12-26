"use client";

import { Download, Play, Square } from "lucide-react";
import { useState } from "react";
import type { Playable } from "@/lib/load";

const row = "grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-1 py-5 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto]";

/** The rows share a `name`, so opening one closes the others and two tracks never play at once. */
export function Track({ title, note, media, audio }: Playable) {
  const [open, setOpen] = useState(false);
  const cells = (
    <>
      <span className="font-display text-xl font-medium leading-tight group-open:text-accent sm:text-2xl">{title}</span>
      <span className="col-span-2 row-start-2 text-body empty:hidden sm:col-span-1 sm:col-start-2 sm:row-start-1">{note}</span>
    </>
  );
  const end = "col-start-2 row-start-1 sm:col-start-3";
  if (audio) {
    const Icon = open ? Square : Play;
    return (
      <div className="relative border-b border-line">
        <details name="track" className="group" onToggle={(event) => setOpen(event.currentTarget.open)}>
          <summary className={`${row} cursor-pointer list-none pr-11 hover:text-accent [&::-webkit-details-marker]:hidden`}>
            {cells}
            <span className={`${end} self-center text-accent`}>
              <Icon className="size-6 fill-current" aria-hidden />
              <span className="sr-only">{open ? "Stop" : "Play"}</span>
            </span>
          </summary>
          {/* Closing the row removes the player, which also stops the sound. */}
          {open && <audio controls autoPlay src={audio} aria-label={title} className="mb-6 block w-full scheme-dark" />}
        </details>
        {/* Beside the summary, not in it, so a tap here does not also start the music. */}
        <a href={audio} download aria-label={`Download ${title}`} title="Download" className="absolute -right-2.5 top-3 grid size-11 place-items-center text-accent hover:text-heading">
          <Download className="size-6" aria-hidden />
        </a>
      </div>
    );
  }
  if (!media) return <div className={`${row} border-b border-line`}>{cells}<span className={`${end} text-body`}>Link needed</span></div>;
  return (
    <details name="track" className="group border-b border-line" onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary className={`${row} cursor-pointer list-none hover:text-accent [&::-webkit-details-marker]:hidden`}>{cells}<span className={`${end} text-accent`}>{media.service}</span></summary>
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
