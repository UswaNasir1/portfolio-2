import React from "react";
import { aboutText, profile } from "../mock";
import * as Icons from "lucide-react";
import { ArrowUpRight } from "lucide-react";

const PillarCard = ({ pillar }) => {
  const Icon = Icons[pillar.icon] || Icons.Sparkles;
  return (
    <div className="group relative bg-[#0f0f0f] border border-[#f4f1ea]/8 p-5 md:p-6 transition-all duration-300 hover:border-[#a01d3f]/60 hover:scale-[1.025] hover:bg-[#121212] cursor-default">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-9 h-9 rounded-md bg-[#1a1a1a] border border-[#f4f1ea]/8 flex items-center justify-center group-hover:bg-[#a01d3f] group-hover:border-[#a01d3f] transition-colors duration-300 shrink-0">
          <Icon size={16} strokeWidth={1.7} className="text-[#f4f1ea]" />
        </div>
        <h3 className="font-display text-base md:text-lg font-semibold tracking-tight leading-tight">
          {pillar.title}
        </h3>
      </div>
      <p className="text-sm text-[#f4f1ea]/60 leading-relaxed">
        {pillar.desc}
      </p>
    </div>
  );
};

const About = () => {
  return (
    <section id="about" className="section-padding bg-[#0a0a0a] text-[#f4f1ea] relative grain overflow-hidden">
      {/* Subtle bordeaux glow */}
      <div
        className="absolute top-1/3 -left-40 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(160,29,63,0.06) 0%, transparent 70%)" }}
      />

      <div className="container-x relative">
        {/* Eyebrow */}
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#a01d3f] mb-6 text-center">
          <span className="text-[#f4f1ea]/40">[ 01 ]</span> &nbsp;—&nbsp; {aboutText.eyebrow}
        </p>

        {/* Big heading */}
        <h2 className="font-display text-4xl md:text-6xl font-semibold leading-[1] tracking-tight text-center mb-12 md:mb-14">
          About <span className="italic font-light">Me.</span>
        </h2>

        {/* Paragraphs — centered, max-w for readability */}
        <div className="max-w-3xl mx-auto space-y-5 text-base md:text-lg leading-relaxed text-[#f4f1ea]/75 text-center mb-16 md:mb-20">
          {aboutText.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {/* Pillar cards — small, tight, 3-up */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {aboutText.pillars.map((pillar) => (
            <PillarCard key={pillar.title} pillar={pillar} />
          ))}
        </div>

        {/* Resume CTA */}
        <div className="mt-14 md:mt-16 flex flex-wrap items-center justify-center gap-5 pt-10 border-t border-[#f4f1ea]/10 max-w-5xl mx-auto">
          <a
            href={profile.resumeUrl}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium bg-[#a01d3f] text-[#f4f1ea] hover:bg-[#861732] transition-colors"
          >
            Download résumé
            <ArrowUpRight size={15} />
          </a>
          <span className="font-mono text-xs uppercase tracking-widest text-[#f4f1ea]/45">
            PDF · 122 KB
          </span>
        </div>
      </div>
    </section>
  );
};

export default About;
