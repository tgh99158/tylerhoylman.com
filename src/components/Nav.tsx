"use client";

import { useEffect, useState } from "react";

type NavLink = { href: string; label: string };

const HOME_LINKS: NavLink[] = [
  { href: "#capabilities", label: "Capabilities" },
  { href: "#demo", label: "Demo" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "/projects", label: "Projects" },
  { href: "/portfolio", label: "About" },
];

/** `logoHref` is "#top" on the homepage and "/" everywhere else. */
export default function Nav({
  links = HOME_LINKS,
  logoHref = "#top",
}: {
  links?: NavLink[];
  logoHref?: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? "border-b border-line bg-void/80 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-10">
        <a
          href={logoHref}
          className="group flex items-center gap-3 font-mono text-[0.78rem] tracking-[0.2em] uppercase"
        >
          <span className="relative flex h-6 w-6 items-center justify-center">
            <span className="absolute inset-0 rounded-full border border-line-bright transition-colors duration-300 group-hover:border-signal" />
            <span className="h-1.5 w-1.5 rounded-full bg-signal" />
          </span>
          <span className="text-ink">Hoylman</span>
        </a>

        <div className="hidden items-center gap-5 md:flex lg:gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative font-mono text-[0.72rem] tracking-[0.18em] text-ink-faint uppercase transition-colors duration-300 hover:text-ink"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full border border-line-bright px-4 py-2 font-mono text-[0.72rem] tracking-[0.18em] text-ink uppercase transition-colors duration-300 hover:border-signal hover:text-signal"
          >
            Contact
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation"
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className={`h-px w-5 bg-ink transition-transform duration-300 ${
              open ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-px w-5 bg-ink transition-transform duration-300 ${
              open ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {open && (
        <div className="border-t border-line bg-void/95 backdrop-blur-xl md:hidden">
          <div className="flex flex-col px-6 py-4">
            {[...links, { href: "#contact", label: "Contact" }].map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-line/60 py-3 font-mono text-[0.8rem] tracking-[0.18em] text-ink-dim uppercase last:border-0"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
