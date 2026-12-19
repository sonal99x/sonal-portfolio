"use client";

import { useEffect, useState } from "react";
import { MagneticButton } from "./motion";

const LINKS = [
  { id: "home", href: "/", label: "Home" },
  { id: "about", href: "/#about", label: "About" },
  { id: "experience", href: "/#experience", label: "Experience" },
  { id: "projects", href: "/projects", label: "Projects" },
  { id: "services", href: "/#services", label: "Services" },
  { id: "contact", href: "/#contact", label: "Contact" },
];

export default function SiteNav({ active }: { active?: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    let lastY = window.scrollY;
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    const onScroll = () => { if (Math.abs(window.scrollY - lastY) > 40) close(); };
    const onClick = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest("#siteDrawer, #siteMenuBtn")) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open]);

  return (
    <>
    <nav className="site-nav scrolled" aria-label="Main">
      <div className="container nav-inner">
        <a href="/" className="brand">Sonal Fernando</a>
        <div className="nav-links">
          {LINKS.map((l) => (
            <a key={l.id} href={l.href} className={active === l.id ? "active" : undefined}>{l.label}</a>
          ))}
        </div>
        <div className="nav-actions">
          <MagneticButton href="mailto:hello@sonalfernando.com" className="btn btn-primary btn-sm">Let's Talk <span aria-hidden>↗</span></MagneticButton>
          <button
            id="siteMenuBtn"
            className="nav-burger"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="siteDrawer"
            onClick={() => setOpen((o) => !o)}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </nav>
      <div id="siteDrawer" className={`mobile-drawer mobile-nav${open ? " open" : ""}`}>
        {LINKS.map((l) => (
          <a key={l.id} href={l.href} className={active === l.id ? "active" : undefined} onClick={() => setOpen(false)}>{l.label}</a>
        ))}
      </div>
    </>
  );
}
