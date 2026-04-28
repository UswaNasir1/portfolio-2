import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, profile } from "../mock";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      // Active section
      const offsets = navLinks
        .map((l) => {
          const el = document.getElementById(l.id);
          if (!el) return null;
          const rect = el.getBoundingClientRect();
          return { id: l.id, top: rect.top };
        })
        .filter(Boolean);
      const current = offsets
        .filter((o) => o.top <= 120)
        .sort((a, b) => b.top - a.top)[0];
      if (current) setActive(current.id);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#f8f6f1]/85 backdrop-blur-md border-b border-[#161616]/8"
          : "bg-transparent"
      }`}
    >
      <div className="container-x flex items-center justify-between h-20">
        <button
          onClick={() => handleNav("home")}
          className="font-display text-xl font-semibold tracking-tight flex items-center gap-2"
          aria-label="Home"
        >
          <span className="inline-block w-2 h-2 rounded-full bg-[#d4583a]" />
          <span>uswa<span className="text-[#d4583a]">.</span>dev</span>
        </button>

        <nav className="hidden md:flex items-center gap-9">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNav(link.id)}
              className={`text-sm font-medium tracking-wide transition-colors duration-200 link-underline ${
                active === link.id ? "text-[#161616]" : "text-[#161616]/60 hover:text-[#161616]"
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={`mailto:${profile.email}`}
            className="btn-accent inline-flex items-center px-5 py-2.5 rounded-full text-sm font-medium"
          >
            Let's talk
          </a>
        </div>

        <button
          className="md:hidden p-2 -mr-2 text-[#161616]"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#f8f6f1] border-t border-[#161616]/8">
          <div className="container-x py-6 flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                className={`text-left py-3 text-base font-medium ${
                  active === link.id ? "text-[#d4583a]" : "text-[#161616]"
                }`}
              >
                {link.label}
              </button>
            ))}
            <a
              href={`mailto:${profile.email}`}
              className="btn-accent mt-3 inline-flex items-center justify-center px-5 py-3 rounded-full text-sm font-medium"
            >
              Let's talk
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
