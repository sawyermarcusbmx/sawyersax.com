"use client";

import { useEffect } from "react";

/**
 * Plays each `data-reveal` element in once, as it scrolls into view (styles in globals.css).
 * Only elements still below the screen are hidden, and only once this runs, so the page is
 * complete without JavaScript and nothing already on show blinks.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Lights wait until the instrument is well up the screen; the rest play near the bottom edge.
    const stops = [
      play("[data-reveal]:not([data-reveal=light])", { rootMargin: "0px 0px -12% 0px" }),
      play("[data-reveal=light]", { rootMargin: "0px 0px -40% 0px", threshold: 0.3 }),
    ];
    return () => stops.forEach((stop) => stop());
  }, []);
  return null;
}

function play(selector: string, options: IntersectionObserverInit) {
  const waiting = [...document.querySelectorAll(selector)].filter((el) => el.getBoundingClientRect().top > window.innerHeight);
  const observer = new IntersectionObserver((entries) => {
    const last = Math.max(...entries.map((e) => (e.isIntersecting ? waiting.indexOf(e.target) : -1)));
    // Everything above it too, so nothing a jump link skipped is left hidden.
    for (const el of waiting.slice(0, last + 1)) {
      el.removeAttribute("data-waiting");
      observer.unobserve(el);
    }
  }, options);
  for (const el of waiting) {
    el.setAttribute("data-waiting", "");
    observer.observe(el);
  }
  return () => {
    observer.disconnect();
    for (const el of waiting) el.removeAttribute("data-waiting");
  };
}
