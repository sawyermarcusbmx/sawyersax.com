"use client";

import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import { type KeyboardEvent, type MouseEvent, useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/load";
import { asset } from "@/lib/site";

const image = (photo: Photo) => ({
  src: asset(photo.src),
  srcSet: photo.sources.map((s) => `${asset(s.src)} ${s.width}w`).join(", ") || undefined,
});
const round = "grid size-12 cursor-pointer place-items-center rounded-full border border-line bg-card text-heading transition-colors hover:border-accent hover:text-accent";

/** The first photo, as a button that opens all of them full screen. */
export function PhotoGallery({ name, detail, photos }: { name: string; detail: string; photos: Photo[] }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const many = photos.length > 1;
  const hint = many ? `${photos.length} photos` : "View larger";

  // The browser's own dialog keeps focus inside, closes on Escape and returns focus here.
  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  const show = (i: number) => {
    const list = track.current;
    list?.scrollTo({ left: ((i + photos.length) % photos.length) * list.clientWidth });
  };
  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step || !many) return;
    event.preventDefault();
    show(index + step);
  };
  // Tapping the empty space around a photo closes the gallery.
  const onClick = (event: MouseEvent) => {
    if (!(event.target as Element).closest("img, button")) dialog.current?.close();
  };

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`${name}: ${many ? `see all ${hint}` : "view larger photo"}`}
        onClick={() => { setIndex(0); setOpen(true); }}
        className="group/photo flex h-full w-full cursor-zoom-in flex-col items-center gap-5"
      >
        <img {...image(photos[0])} sizes="15rem" alt="" loading="lazy" className="min-h-0 w-full flex-1 object-contain transition-transform duration-300 group-hover/photo:scale-[1.04]" />
        <span className="inline-flex items-center gap-2 rounded-full border border-accent px-4 py-1.5 text-sm font-semibold text-accent transition-colors group-hover/photo:bg-accent group-hover/photo:text-page">
          <Images className="size-4" aria-hidden />{hint}
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-label={`${name} photos`}
        onClose={() => setOpen(false)}
        onKeyDown={onKeyDown}
        onClick={onClick}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-page text-heading backdrop:bg-page"
      >
        {open && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
              <div>
                <p className="font-display text-xl font-medium text-accent">{name}</p>
                {detail && <p className="text-body">{detail}</p>}
              </div>
              <button type="button" aria-label="Close gallery" onClick={() => dialog.current?.close()} className={round}><X aria-hidden /></button>
            </div>

            <ul
              ref={track}
              onScroll={({ currentTarget: t }) => setIndex(Math.round(t.scrollLeft / t.clientWidth))}
              className="flex min-h-0 flex-1 snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-contain [scrollbar-width:none] motion-safe:scroll-smooth"
            >
              {photos.map((photo, i) => (
                <li key={photo.src} className="flex w-full shrink-0 snap-center snap-always items-center justify-center px-5 sm:px-24">
                  <img {...image(photo)} sizes="30rem" alt={`${name}, photo ${i + 1} of ${photos.length}`} className="h-full max-w-full object-contain" />
                </li>
              ))}
            </ul>

            {many ? (
              <div className="flex items-center justify-center gap-4 px-5 py-5">
                <button type="button" aria-label="Previous photo" onClick={() => show(index - 1)} className={round}><ChevronLeft aria-hidden /></button>
                <div className="flex gap-2 overflow-x-auto p-1.5">
                  {photos.map((photo, i) => (
                    <button
                      key={photo.src}
                      type="button"
                      aria-label={`Show photo ${i + 1}`}
                      aria-current={i === index}
                      onClick={() => show(i)}
                      className="size-16 shrink-0 cursor-pointer rounded border border-line p-1 opacity-60 transition-opacity hover:opacity-100 aria-[current=true]:border-accent aria-[current=true]:opacity-100"
                    >
                      <img {...image(photo)} sizes="4rem" alt="" className="size-full object-contain" />
                    </button>
                  ))}
                </div>
                <button type="button" aria-label="Next photo" onClick={() => show(index + 1)} className={round}><ChevronRight aria-hidden /></button>
              </div>
            ) : <div className="h-6" />}
          </div>
        )}
      </dialog>
    </>
  );
}
