import type { ReactNode } from "react";

/** Each heading carries a real saxophone fingering, stepping down the scale. */
const NOTES = { B: 1, A: 2, G: 3, F: 4, E: 5, D: 6 };
export type Note = keyof typeof NOTES;

export function Heading({ id, title, note }: { id: string; title: string; note: Note }) {
  return (
    <header data-reveal className="mb-8 sm:mb-12">
      <svg viewBox="0 0 150 20" width="150" height="20" aria-hidden data-reveal="dots" className="mb-4 stroke-accent stroke-[1.5]">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <circle key={i} cx={10 + i * 22 + (i > 2 ? 18 : 0)} cy="10" r="7" className={i < NOTES[note] ? "pressed fill-accent" : "fill-none"} style={{ transitionDelay: `${i * 0.16}s` }} />
        ))}
        <line x1="74" x2="74" y1="3" y2="17" />
      </svg>
      <h2 id={id} className="text-[clamp(2.4rem,6vw,4.25rem)] leading-[1.1]">{title}</h2>
    </header>
  );
}

export function Section({ children, ...heading }: { id: string; title: string; note: Note; children: ReactNode }) {
  return (
    <section aria-labelledby={heading.id}>
      <div className="wrap py-14 sm:py-24">
        <Heading {...heading} />
        {children}
      </div>
    </section>
  );
}
