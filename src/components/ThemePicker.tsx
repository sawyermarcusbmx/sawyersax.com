"use client";

import { useId, useSyncExternalStore } from "react";
import { THEME_KEY, type ThemeId, themeIds, themes } from "@/lib/themes";

const CHANGED = "themechange";

function subscribe(update: () => void) {
  window.addEventListener(CHANGED, update);
  return () => window.removeEventListener(CHANGED, update);
}

function choose(id: ThemeId) {
  document.documentElement.dataset.theme = id;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themes[id].page);
  try {
    localStorage.setItem(THEME_KEY, id);
  } catch {
    // Private browsing can block storage; the choice then lasts until reload.
  }
  window.dispatchEvent(new Event(CHANGED));
}

export function ThemePicker({ defaultTheme, showLabels = false }: { defaultTheme: ThemeId; showLabels?: boolean }) {
  const group = useId();
  const current = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.theme as ThemeId,
    () => defaultTheme,
  );
  return (
    <fieldset className={showLabels ? "grid" : "flex"}>
      <legend className={showLabels ? "mb-1 text-body" : "sr-only"}>Color scheme</legend>
      {themeIds.map((id) => (
        <label key={id} title={themes[id].label} className="flex min-h-11 min-w-9 cursor-pointer items-center justify-center gap-3 has-checked:text-accent data-labels:justify-start" data-labels={showLabels || undefined}>
          <input type="radio" name={group} value={id} checked={current === id} onChange={() => choose(id)} className="peer sr-only" />
          <span
            aria-hidden
            className="size-6 rounded-full border border-body/60 outline-offset-2 outline-heading peer-checked:outline-2 peer-focus-visible:outline-3 peer-focus-visible:outline-accent"
            style={{ background: `linear-gradient(135deg, ${themes[id].card} 50%, ${themes[id].accent} 50%)` }}
          />
          <span className={showLabels ? "" : "sr-only"}>{themes[id].label}</span>
        </label>
      ))}
    </fieldset>
  );
}
