import React from "react";
import { aboutText, profile } from "../mock";
import { Sparkles } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="section-padding bg-[#161616] text-[#f8f6f1] relative grain">
      <div className="container-x relative">
        <div className="grid grid-cols-12 gap-y-12 md:gap-x-12">
          <div className="col-span-12 md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#d4583a] mb-6">
              — 01 / About
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight tracking-tight">
              An engineer who reads the docs and rewrites them.
            </h2>
            <div className="mt-8 hidden md:block">
              <div className="font-mono text-xs uppercase tracking-widest text-[#f8f6f1]/45 mb-3">
                Currently
              </div>
              <div className="text-sm text-[#f8f6f1]/80 space-y-1">
                <div>Open to senior full-stack roles</div>
                <div>Consulting select product teams</div>
                <div>Building a side project in Rust</div>
              </div>
            </div>
          </div>

          <div className="col-span-12 md:col-span-8">
            <div className="space-y-6 text-base md:text-lg leading-relaxed text-[#f8f6f1]/85 max-w-2xl">
              {aboutText.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#f8f6f1]/10 border border-[#f8f6f1]/10">
              {aboutText.values.map((v) => (
                <div
                  key={v.label}
                  className="bg-[#161616] p-7 hover:bg-[#1f1f1f] transition-colors duration-300"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles size={14} className="text-[#d4583a]" />
                    <span className="font-display text-lg font-medium">{v.label}</span>
                  </div>
                  <p className="text-sm text-[#f8f6f1]/70 leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-4">
              <a
                href={profile.resumeUrl}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium bg-[#f8f6f1] text-[#161616] hover:bg-[#d4583a] hover:text-[#f8f6f1] transition-colors duration-300"
              >
                Download résumé
              </a>
              <span className="font-mono text-xs uppercase tracking-widest text-[#f8f6f1]/45">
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
