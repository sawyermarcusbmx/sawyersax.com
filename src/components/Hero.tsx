import { ImageIcon } from "lucide-react";
import type { PhotoSlot } from "@/lib/load";
import { asset } from "@/lib/site";
import { Spotlight } from "./Spotlight";

interface Props {
  name: string;
  instrument: string;
  pitch: string;
  photo: PhotoSlot;
  photoAlt: string;
  spotlight: { x: number; y: number };
  hasVideos: boolean;
}

export function Hero({ name, instrument, pitch, photo, photoAlt, spotlight, hasVideos }: Props) {
  // Lets the name shrink just enough that its longest word stays whole.
  const longest = Math.max(...name.split(/\s+/).map((word) => word.length));
  return (
    <section aria-labelledby="name" className="hero relative isolate overflow-hidden">
      <div aria-hidden className="hero-picture absolute inset-0 -z-10" />
      <div className={`wrap grid items-center gap-10 pb-16 pt-12 lg:min-h-[min(calc(100svh-4.5rem),52rem)] lg:gap-16 lg:py-14 ${photo ? "lg:grid-cols-[1.35fr_1fr]" : ""}`}>
        <div className="@container relative z-10 min-w-0">
          <h1 id="name" className="leading-[.98] wrap-anywhere" style={{ fontSize: `min(clamp(3rem, 9.5vw, 7.5rem), 100cqi / ${(longest * 0.56).toFixed(2)})` }}>
            {name}
          </h1>
          {instrument && <p className="mt-4 font-display text-[clamp(1.5rem,3vw,2.4rem)] italic leading-tight text-accent">{instrument}</p>}
          {pitch && <p className="mt-6 max-w-[34ch] text-balance text-lg text-body sm:text-xl">{pitch}</p>}
          <div className="mt-9 flex flex-wrap gap-3">
            <a className="btn" href="#book">Book a gig</a>
            {hasVideos && <a className="btn-quiet" href="#watch">Watch</a>}
          </div>
        </div>
        {photo && (
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <Spotlight {...spotlight}>
              <div className="relative aspect-4/5 max-h-[42rem] w-full overflow-hidden rounded">
                {photo === "placeholder" ? (
                  <div className="grid size-full place-content-center justify-items-center gap-3 rounded border border-dashed border-body bg-card text-body">
                    <ImageIcon className="size-10" strokeWidth={1.25} aria-hidden />
                    <p>Photo goes here</p>
                  </div>
                ) : (
                  <img
                    src={asset(photo.src)}
                    srcSet={photo.sources.map((s) => `${asset(s.src)} ${s.width}w`).join(", ") || undefined}
                    sizes="(min-width: 64rem) 30rem, (min-width: 32rem) 28rem, 92vw"
                    alt={photoAlt || name}
                    fetchPriority="high"
                    className="size-full object-cover"
                  />
                )}
              </div>
            </Spotlight>
          </div>
        )}
      </div>
    </section>
  );
}
