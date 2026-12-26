import type { CSSProperties } from "react";
import Markdown from "react-markdown";
import type { Credit, Photo, PhotoSlot } from "@/lib/load";
import { PhotoGallery } from "./PhotoGallery";
import { Section } from "./Section";

interface Props {
  bio: string;
  instruments: { name: string; detail: string; photos: PhotoSlot[]; credit: Credit | null }[];
  styles: string[];
  eventTypes: string[];
  area: string;
}

export function About({ bio, instruments, styles, eventTypes, area }: Props) {
  const hasPhotos = instruments.some((i) => i.photos.length > 0);
  const facts = [
    { term: "Plays", items: styles },
    { term: "Available for", items: eventTypes },
    { term: "Based in", items: area ? [area] : [] },
  ].filter((fact) => fact.items.length > 0);
  return (
    <Section id="about" title="About" note="G">
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:gap-20">
        <div data-reveal className="space-y-5 font-display text-[clamp(1.35rem,2.4vw,1.9rem)] leading-[1.4] [&_a]:text-accent [&_a]:underline [&_li]:ml-6 [&_ul]:list-disc">
          <Markdown>{bio}</Markdown>
        </div>
        <dl data-reveal className="grid content-start gap-7">
          {facts.map(({ term, items }) => (
            <div key={term}>
              <dt className="mb-1 font-semibold text-accent">{term}</dt>
              {items.map((item, i) => <dd key={i}>{item}</dd>)}
            </div>
          ))}
        </dl>
      </div>
      {instruments.length > 0 && (
        <div className="mt-14 sm:mt-20">
          <div data-reveal><h3 className="mb-5 text-3xl">Instruments</h3></div>
          <ul className="grid border-t border-line sm:grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] sm:gap-x-8">
            {instruments.map(({ name, detail, photos, credit }, i) => {
              const real = photos.filter((p): p is Photo => !!p && p !== "placeholder");
              return (
              <li key={i} data-reveal className="border-b border-line py-5">
                {hasPhotos && (
                  <div data-reveal="light" className={`glow relative isolate mb-6 mt-2 h-96 items-center justify-center sm:h-112 ${photos.length ? "flex" : "hidden sm:flex"}`} style={{ "--turn": i } as CSSProperties}>
                    {real.length > 0 ? <PhotoGallery name={name} detail={detail} photos={real} /> : photos.length > 0 && (
                      <p className="grid h-full w-40 place-items-center border border-dashed border-line px-4 text-center">Photo goes here</p>
                    )}
                  </div>
                )}
                <p className="font-display text-xl font-medium text-accent">{name}</p>
                {detail && <p className="mt-1 text-body">{detail}</p>}
                {credit && (
                  <p className="mt-2 text-xs text-body [&_a]:underline [&_a]:underline-offset-2">
                    {credit.note && `${credit.note}. `}Photos: {credit.href ? <a href={credit.href} target="_blank" rel="noopener">{credit.by}</a> : credit.by}
                    {credit.license && <>, {credit.licenseHref ? <a href={credit.licenseHref} target="_blank" rel="noopener license">{credit.license}</a> : credit.license}</>}
                    {credit.changes && `, ${credit.changes}`}
                  </p>
                )}
              </li>
              );
            })}
          </ul>
        </div>
      )}
    </Section>
  );
}
