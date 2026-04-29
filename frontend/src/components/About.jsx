import React from "react";
import { aboutText, profile } from "../mock";
import * as Icons from "lucide-react";
import { ArrowUpRight } from "lucide-react";

const PillarCard = ({ pillar, idx }) => {
  const Icon = Icons[pillar.icon] || Icons.Sparkles;
  return (
    <div
      className="group relative bg-[#0f0f0f] border border-[#f4f1ea]/8 p-7 md:p-8 hover:border-[#a01d3f]/50 transition-all duration-500 hover-lift overflow-hidden reveal-up"
      style={{ animationDelay: `${idx * 90}ms` }}
    >
      {/* Bordeaux corner accent */}
      <div className="absolute top-0 right-0 w-12 h-12 pointer-events-none">
        <div className="absolute top-0 right-0 w-px h-8 bg-gradient-to-b from-[#a01d3f] to-transparent" />
        <div className="absolute top-0 right-0 h-px w-8 bg-gradient-to-l from-[#a01d3f] to-transparent" />
      </div>

      {/* Index */}
      <span className="font-mono text-[10px] uppercase tracking-widest text-[#a01d3f]">
        / 0{idx + 1}
      </span>

      {/* Icon */}
      <div className="mt-6 mb-7 w-12 h-12 rounded-lg bg-[#1a1a1a] border border-[#f4f1ea]/10 flex items-center justify-center group-hover:bg-[#a01d3f] group-hover:border-[#a01d3f] transition-colors duration-500">
        <Icon size={20} strokeWidth={1.6} className="text-[#f4f1ea] transition-colors" />
      </div>

      {/* Title */}
      <h3 className="font-display text-xl md:text-2xl font-semibold tracking-tight mb-3">
        {pillar.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-[#f4f1ea]/60 leading-relaxed">
        {pillar.desc}
      </p>
    </div>
  );
};

const About = () => {
  return (
    <section id="about" className="section-padding bg-[#0a0a0a] text-[#f4f1ea] relative grain overflow-hidden">
      {/* Subtle bordeaux blob */}
      <div
        className="absolute top-1/3 -left-40 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(160,29,63,0.06) 0%, transparent 70%)" }}
      />

      <div className="container-x relative">
        {/* Header */}
        <div className="grid grid-cols-12 gap-y-10 md:gap-x-12 items-end mb-14 md:mb-20">
          <div className="col-span-12 md:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#a01d3f] mb-6">
              <span className="text-[#f4f1ea]/40">[ 01 ]</span> &nbsp;—&nbsp; {aboutText.eyebrow}
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-semibold leading-[1] tracking-tight">
              About<br />
              <span className="italic font-light">Me.</span>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-5">
            <div className="space-y-5 text-base md:text-[17px] leading-relaxed text-[#f4f1ea]/75 md:ml-auto md:max-w-md">
              {aboutText.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Pillar cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {aboutText.pillars.map((pillar, idx) => (
            <PillarCard key={pillar.title} pillar={pillar} idx={idx} />
          ))}
        </div>

        {/* Resume CTA */}
        <div className="mt-14 md:mt-16 flex flex-wrap items-center gap-5 pt-10 border-t border-[#f4f1ea]/10">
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
