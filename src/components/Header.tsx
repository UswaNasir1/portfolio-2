"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/data/content";
import { scrollToId } from "@/lib/scroll";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const header = document.querySelector("header");
      const offset = (header?.getBoundingClientRect().height ?? 72) + 24;
      const positions: { id: string; top: number }[] = [];
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          positions.push({ id: link.id, top: el.getBoundingClientRect().top });
        }
      }
      const current = positions
        .filter((p) => p.top <= offset)
        .sort((a, b) => b.top - a.top)[0];
      setActive(current?.id ?? "");
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const goTo = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setOpen(false);
    scrollToId(id);
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors",
        scrolled
          ? "border-border bg-ground/90 backdrop-blur-md"
          : "border-transparent bg-ground/70 backdrop-blur-sm",
      )}
    >
      <div className="container-site flex h-16 items-center justify-between md:h-[72px]">
        <a
          href="#top"
          className="font-display text-sm font-bold uppercase tracking-[0.06em] text-ink"
          onClick={(e) => goTo(e, "top")}
        >
          {siteConfig.name}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => goTo(e, link.id)}
              className={cn(
                "inline-flex min-h-11 items-center text-sm font-medium transition-colors",
                active === link.id ? "text-ink" : "text-muted hover:text-ink",
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-border bg-ground md:hidden"
        >
          <div className="container-site flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => goTo(e, link.id)}
                className={cn(
                  "rounded-xl px-3 py-3 text-base font-medium",
                  active === link.id ? "bg-soft text-ink" : "text-muted",
                )}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
