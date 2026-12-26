"use client";

import { Play } from "lucide-react";
import { type MouseEvent, useEffect, useState } from "react";
import type { Media } from "@/lib/media";

/** Shows a thumbnail; the video's player only loads once someone presses play. */
export function VideoPlayer({ title, media, large }: { title: string; media: Media; large: boolean }) {
  const [playing, setPlaying] = useState(false);
  const [sharp, setSharp] = useState<string | null>(null);
  const { videoId } = media;

  // Not every video has a large thumbnail; YouTube answers with a tiny grey one.
  useEffect(() => {
    if (!large || !videoId) return;
    const image = new Image();
    image.onload = () => image.naturalWidth > 200 && setSharp(image.src);
    image.src = `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;
    return () => { image.onload = null; };
  }, [large, videoId]);

  if (playing) {
    const src = new URL(media.embed);
    src.searchParams.set("autoplay", "1");
    return (
      <iframe
        src={src.href}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        className="absolute inset-0 size-full"
        ref={(frame) => frame?.focus()}
      />
    );
  }

  const play = (event: MouseEvent) => {
    // Let people open the video in a new tab the usual ways.
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    setPlaying(true);
  };
  return (
    <a href={media.url} target="_blank" rel="noopener" onClick={play} aria-label={`Play video: ${title}`} className="group/play absolute inset-0 grid place-items-center bg-black focus-visible:-outline-offset-4">
      {videoId && (
        <img src={sharp ?? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`} alt="" loading="lazy" className="absolute inset-0 size-full object-cover opacity-80 transition-opacity group-hover/play:opacity-100" />
      )}
      <span className="relative grid size-17 place-items-center rounded-full bg-accent text-page"><Play className="ml-1 size-7 fill-current" aria-hidden /></span>
    </a>
  );
}
