import React from "react";
import { aboutText, profile } from "../mock";
import { Sparkles, ArrowUpRight } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="section-padding bg-[#f4f1ea] text-[#0a0a0a] relative">
      <div className="container-x relative">
        <div className="grid grid-cols-12 gap-y-12 md:gap-x-12">
          <div className="col-span-12 md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#0a0a0a]/55 mb-6">
              <span className="text-[#0a0a0a]">[ 01 ]</span> &nbsp;—&nbsp; About
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight tracking-tight">
              An engineer who reads the docs<br />
              <span className="italic font-light">and rewrites them.</span>
            </h2>
            <div className="mt-10 hidden md:block">
              <div className="font-mono text-xs uppercase tracking-widest text-[#0a0a0a]/45 mb-3">
                Currently
              </div>
              <div className="text-sm text-[#0a0a0a]/80 space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-[#0a0a0a]" />
                  Open to senior full-stack roles
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-[#0a0a0a]" />
                  Consulting select product teams
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-[#0a0a0a]" />
                  Building a side project in Rust
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-12 md:col-span-8">
            <div className="space-y-6 text-base md:text-lg leading-relaxed text-[#0a0a0a]/80 max-w-2xl">
              {aboutText.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#0a0a0a]/15 border border-[#0a0a0a]/15">
              {aboutText.values.map((v) => (
                <div
                  key={v.label}
                  className="bg-[#f4f1ea] p-7 hover:bg-[#0a0a0a] hover:text-[#f4f1ea] transition-colors duration-300 group"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles size={14} className="text-[#0a0a0a] group-hover:text-[#cdff00] transition-colors" />
                    <span className="font-display text-lg font-medium">{v.label}</span>
                  </div>
                  <p className="text-sm leading-relaxed opacity-75">{v.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-4">
              <a
                href={profile.resumeUrl}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium bg-[#0a0a0a] text-[#f4f1ea] hover:bg-[#cdff00] hover:text-[#0a0a0a] transition-colors duration-300"
              >
                Download résumé
                <ArrowUpRight size={15} />
              </a>
              <span className="font-mono text-xs uppercase tracking-widest text-[#0a0a0a]/45">
                PDF · 122 KB
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
