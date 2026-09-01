"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  ["Software", "#software"], ["Research", "#innovation"], ["Design", "#design"],
  ["About", "#about"], ["Contact", "#contact"],
] as const;

export function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event: KeyboardEvent) { if (event.key === "Escape") setOpen(false); }
    function closeOnOutsideClick(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsideClick);
    };
  }, [open]);

  return (
    <nav aria-label="Mobile navigation" className="fixed top-3 right-3 left-3 z-50 hidden items-center justify-between rounded-2xl border border-white/10 bg-canvas/90 px-3 py-2 shadow-xl backdrop-blur max-[768px]:flex" ref={navRef}>
      <a className="flex min-h-11 items-center px-2 font-bold" href="#top" onClick={() => setOpen(false)}>AKI<span className="text-accent">.</span></a>
      <button aria-controls="mobile-navigation-menu" aria-expanded={open} aria-label={open ? "Close navigation menu" : "Open navigation menu"} className="grid min-h-11 min-w-11 place-items-center rounded-xl border border-white/15 font-mono text-lg hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" onClick={() => setOpen((value) => !value)} type="button">
        <span aria-hidden="true">{open ? "×" : "≡"}</span>
      </button>
      {open && <div className="absolute top-[calc(100%+8px)] right-0 left-0 grid overflow-hidden rounded-2xl border border-white/10 bg-[#121219] p-2 shadow-2xl" id="mobile-navigation-menu">
        {links.map(([label, href]) => <a className="flex min-h-11 items-center rounded-xl px-4 text-sm font-bold hover:bg-white/5 hover:text-accent focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-accent" href={href} key={href} onClick={() => setOpen(false)}>{label}</a>)}
      </div>}
    </nav>
  );
}
