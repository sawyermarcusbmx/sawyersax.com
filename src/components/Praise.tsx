import { Section } from "./Section";

export function Praise({ quotes, gigs }: { quotes: { quote: string; from: string }[]; gigs: string[] }) {
  return (
    <Section id="heard" title="Heard at" note="F">
      <div className="space-y-12">
        {gigs.length > 0 && (
          <ul data-reveal className="flex flex-wrap gap-x-9 gap-y-1.5 font-display text-xl font-medium sm:text-3xl">
            {gigs.map((gig, i) => <li key={i}>{gig}</li>)}
          </ul>
        )}
        {quotes.length > 0 && (
          <div className="grid gap-10 md:grid-cols-2">
            {quotes.map(({ quote, from }, i) => (
              <figure key={i} data-reveal>
                <blockquote className="font-display text-xl italic">“{quote}”</blockquote>
                {from && <figcaption className="mt-3 text-body">{from}</figcaption>}
              </figure>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}
