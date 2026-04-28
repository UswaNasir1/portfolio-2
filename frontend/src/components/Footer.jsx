import React from "react";
import { ArrowUpRight } from "lucide-react";
import { profile, navLinks } from "../mock";

const Footer = () => {
  const year = new Date().getFullYear();
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#f8f6f1] border-t border-[#161616]/12">
      <div className="container-x py-16 md:py-20">
        <div className="grid grid-cols-12 gap-y-12 md:gap-x-12">
          <div className="col-span-12 md:col-span-6">
            <h3 className="font-display text-4xl md:text-6xl font-semibold leading-[0.95] tracking-tight">
              Let's build<br />
              <span className="italic font-light">something good.</span>
            </h3>
            <a
              href={`mailto:${profile.email}`}
              className="mt-8 inline-flex items-center gap-2 group"
            >
              <span className="font-display text-xl md:text-2xl link-underline">
                {profile.email}
              </span>
              <ArrowUpRight
                size={20}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 text-[#d4583a]"
              />
            </a>
          </div>

          <div className="col-span-6 md:col-span-3">
            <div className="font-mono text-[10px] uppercase tracking-widest text-[#161616]/45 mb-4">
              Sitemap
            </div>
            <ul className="space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => scrollTo(l.id)}
                    className="text-sm text-[#161616]/75 hover:text-[#d4583a] transition-colors"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-6 md:col-span-3">
            <div className="font-mono text-[10px] uppercase tracking-widest text-[#161616]/45 mb-4">
              Elsewhere
            </div>
            <ul className="space-y-2.5">
              <li>
                <a href={profile.socials.github} target="_blank" rel="noreferrer" className="text-sm text-[#161616]/75 hover:text-[#d4583a] transition-colors">
                  GitHub
                </a>
              </li>
              <li>
                <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="text-sm text-[#161616]/75 hover:text-[#d4583a] transition-colors">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={profile.socials.twitter} target="_blank" rel="noreferrer" className="text-sm text-[#161616]/75 hover:text-[#d4583a] transition-colors">
                  Twitter / X
                </a>
              </li>
              <li>
                <a href={profile.resumeUrl} className="text-sm text-[#161616]/75 hover:text-[#d4583a] transition-colors">
                  Résumé
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-[#161616]/10 flex items-center justify-between flex-wrap gap-4">
          <span className="font-mono text-xs text-[#161616]/55">
            © {year} {profile.name}. Crafted with care.
          </span>
          <span className="font-mono text-xs text-[#161616]/55">
            Designed &amp; built in 2025
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
