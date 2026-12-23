"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { PhotoSlot } from "@/lib/load";
import { asset } from "@/lib/site";
import type { ThemeId } from "@/lib/themes";
import { ThemePicker } from "./ThemePicker";

interface Props {
  name: string;
  logo: PhotoSlot;
  nav: { href: string; label: string }[];
  showThemePicker: boolean;
  defaultTheme: ThemeId;
}

export function Header({ name, logo, nav, showThemePicker, defaultTheme }: Props) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 64rem)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-4">
        <a href="#main" onClick={close} className="flex min-w-0 items-center gap-2 sm:gap-3">
          {logo === "placeholder" && (
            <span className="grid size-11 shrink-0 sm:w-16 place-items-center rounded border border-dashed border-body text-sm text-body">Logo</span>
          )}
          {logo && logo !== "placeholder" ? (
            <img src={asset(logo.sources[0]?.src ?? logo.src)} alt={name} className="h-11 w-auto max-w-48 object-contain" />
          ) : (
            <span className="truncate font-display text-lg font-medium sm:text-xl">{name}</span>
          )}
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map(({ href, label }) => (
            <a key={href} href={href} className="rounded px-3 py-2 font-medium text-body transition-colors hover:text-accent">{label}</a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          {showThemePicker && <div className="hidden lg:block"><ThemePicker defaultTheme={defaultTheme} /></div>}
          <a href="#book" onClick={close} className="btn min-h-11 px-4 py-2">Book<span className="hidden sm:inline">&nbsp;a gig</span></a>
          <button
            ref={toggle}
            type="button"
            className="-mr-2 grid size-11 cursor-pointer place-items-center rounded lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-7" aria-hidden /> : <Menu className="size-7" aria-hidden />}
          </button>
        </div>
      </div>

      <div id="mobile-nav" hidden={!open} className="absolute inset-x-0 top-full max-h-[calc(100svh-4.5rem)] overflow-y-auto border-b border-line bg-page lg:hidden">
        <nav aria-label="Mobile" className="wrap py-3">
          {nav.map(({ href, label }) => (
            <a key={href} href={href} onClick={close} className="block border-b border-line py-3.5 font-display text-2xl hover:text-accent">{label}</a>
          ))}
        </nav>
        {showThemePicker && <div className="wrap pb-5 pt-2"><ThemePicker defaultTheme={defaultTheme} showLabels /></div>}
      </div>
    </header>
  );
}
