import type { Playable } from "@/lib/load";
import { Section } from "./Section";
import { Track } from "./Track";

export function Music({ tracks }: { tracks: Playable[] }) {
  return (
    <Section id="listen" title="Listen" note="A">
      <div data-reveal className="border-t border-line">{tracks.map((track, i) => <Track key={i} {...track} />)}</div>
    </Section>
  );
}
