import { Section } from "./Section";

const tile = "flex min-h-20 items-center justify-between gap-4 rounded border border-line bg-band px-6 py-4 font-display text-2xl font-medium";

export function Links({ links }: { links: { label: string; href: string | null }[] }) {
  return (
    <Section id="follow" title="Follow" note="E">
      <ul className="grid gap-4 sm:grid-cols-[repeat(auto-fit,minmax(13rem,1fr))]">
        {links.map(({ label, href }, i) => (
          <li key={i} data-reveal>
            {href ? (
              <a href={href} target="_blank" rel="noopener me" className={`${tile} text-accent transition-colors hover:border-accent hover:bg-accent hover:text-page`}>{label}</a>
            ) : (
              <span className={`${tile} border-dashed`}>{label}<small className="font-sans text-base font-normal text-body">Link needed</small></span>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
