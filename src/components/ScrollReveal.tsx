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
    // How far a full-width block travels to come from just past the edge of the screen.
    const main = document.querySelector("main");
    const measure = () => {
      const wide = document.documentElement.clientWidth;
      main?.style.setProperty("--edge", `${Math.round(wide / 2 + Math.min(wide / 2, 576))}px`);
    };
    measure();
    window.addEventListener("resize", measure);
    // Lights wait until the instrument is well up the screen; the rest play near the bottom edge.
    const stops = [
      play("[data-reveal]:not([data-reveal=light])", { rootMargin: "0px 0px -5% 0px" }),
      play("[data-reveal=light]", { rootMargin: "0px 0px -40% 0px", threshold: 0.3 }),
    ];
    return () => {
      window.removeEventListener("resize", measure);
      stops.forEach((stop) => stop());
    };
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
    // Off to the side, a lazy photo would only load once it had already slid in.
    for (const img of el.querySelectorAll("img")) img.loading = "eager";
    observer.observe(el);
  }
  return () => {
    observer.disconnect();
    for (const el of waiting) el.removeAttribute("data-waiting");
  };
}
