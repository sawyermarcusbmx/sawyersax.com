import type { ReactNode } from "react";

const RX = 36;
const RY = 5.5;
const warm = "[stop-color:var(--t-accent-hover)]";
const layer = "pointer-events-none absolute inset-0 size-full overflow-visible";

/**
 * A stage light shining down on a cut-out performer: the beam and the pool of light on the
 * floor go behind the photo, and a faint haze goes in front so the two belong together.
 * `x` and `y` say where the feet are, in percent of the photo from its left and top edges.
 * Drawn in units of 1% of the photo's width, so the 4:5 photo is 100 by 125.
 */
export function Spotlight({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  const floor = y * 1.25;
  const cone = `M${x - 5} -150H${x + 5}L${x + RX} ${floor}A${RX} ${RY} 0 0 1 ${x - RX} ${floor}Z`;
  return (
    <>
      <svg aria-hidden viewBox="0 0 100 125" preserveAspectRatio="none" className={`lights-up ${layer}`}>
        <defs>
          <filter id="spot-soft" x="-20%" y="-10%" width="140%" height="120%"><feGaussianBlur stdDeviation="1.2" /></filter>
          <linearGradient id="spot-beam" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="-40" y2={floor}>
            {/* On small screens the text sits above the photo, so the light only fades in below it. */}
            <stop className={`${warm} [stop-opacity:0] lg:[stop-opacity:.6]`} />
            <stop offset=".18" className={`${warm} [stop-opacity:0] lg:[stop-opacity:.52]`} />
            <stop offset=".3" className={warm} stopOpacity=".48" />
            <stop offset="1" className={warm} stopOpacity=".26" />
          </linearGradient>
          <radialGradient id="spot-pool">
            <stop className={warm} stopOpacity=".85" />
            <stop offset="1" className={warm} stopOpacity=".45" />
          </radialGradient>
          <radialGradient id="spot-shadow">
            <stop className="[stop-color:var(--t-page)]" stopOpacity=".75" />
            <stop offset="1" className="[stop-color:var(--t-page)]" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path d={cone} fill="url(#spot-beam)" filter="url(#spot-soft)" />
        <ellipse cx={x} cy={floor} rx={RX} ry={RY} fill="url(#spot-pool)" filter="url(#spot-soft)" />
        <ellipse cx={x} cy={floor + 0.8} rx="14" ry="2.4" fill="url(#spot-shadow)" />
      </svg>
      {children}
      <svg aria-hidden viewBox="0 0 100 125" preserveAspectRatio="none" className={`lights-up ${layer}`}>
        <path d={cone} opacity=".12" fill="url(#spot-beam)" filter="url(#spot-soft)" />
      </svg>
    </>
  );
}
