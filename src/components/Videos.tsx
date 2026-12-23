import type { Playable } from "@/lib/load";
import { Section } from "./Section";
import { VideoPlayer } from "./VideoPlayer";

export function Videos({ videos }: { videos: Playable[] }) {
  return (
    <Section id="watch" title="Watch" note="B">
      <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
        {videos.map(({ title, note, media }, i) => (
          <li key={i} data-reveal className="group first:sm:col-span-2">
            <div className="relative aspect-video overflow-hidden rounded bg-page">
              {media ? (
                <VideoPlayer title={title} media={media} large={i === 0} />
              ) : (
                <p className="grid size-full place-items-center rounded border border-dashed border-line text-body">Video goes here</p>
              )}
            </div>
            <h3 className={`mt-4 leading-tight ${i === 0 ? "text-2xl sm:text-3xl" : "text-xl"}`}>{title}</h3>
            {note && <p className="mt-1 text-body">{note}</p>}
          </li>
        ))}
      </ul>
    </Section>
  );
}
