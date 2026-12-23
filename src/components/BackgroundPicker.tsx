"use client";

import { useSyncExternalStore } from "react";
import { BACKGROUND_KEY, type BackgroundId, backgroundIds, backgrounds } from "@/lib/backgrounds";

const CHANGED = "backgroundchange";

function subscribe(update: () => void) {
  window.addEventListener(CHANGED, update);
  return () => window.removeEventListener(CHANGED, update);
}

function choose(id: BackgroundId) {
  document.documentElement.dataset.background = id;
  try {
    localStorage.setItem(BACKGROUND_KEY, id);
  } catch {
    // Private browsing can block storage; the choice then lasts until reload.
  }
  window.dispatchEvent(new Event(CHANGED));
}

/** A small box in the corner for trying out hero backgrounds. */
export function BackgroundPicker({ defaultBackground }: { defaultBackground: BackgroundId }) {
  const current = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.background as BackgroundId,
    () => defaultBackground,
  );
  return (
    <label className="fixed bottom-3 right-3 z-30 flex items-center gap-2 rounded border border-line bg-page py-1 pl-3 pr-1 text-sm text-body">
      Background
      <select
        value={current}
        onChange={(event) => choose(event.target.value as BackgroundId)}
        className="min-h-11 cursor-pointer rounded bg-card px-2 text-base text-heading scheme-dark"
      >
        {backgroundIds.map((id) => <option key={id} value={id}>{backgrounds[id]}</option>)}
      </select>
    </label>
  );
}
