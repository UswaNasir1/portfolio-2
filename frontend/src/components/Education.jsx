import React from "react";
import { education } from "../mock";
import { GraduationCap, MapPin, Award, BookOpen } from "lucide-react";

const Education = () => {
  const edu = education[0];

  return (
    <section id="education" className="section-padding bg-[#0a0a0a] text-[#f4f1ea] relative overflow-hidden">
      {/* Bordeaux glow */}
      <div
        className="absolute top-1/2 -right-40 w-[500px] h-[500px] rounded-full pointer-events-none -translate-y-1/2"
        style={{ background: "radial-gradient(circle, rgba(160,29,63,0.06) 0%, transparent 70%)" }}
      />

      <div className="container-x relative">
        {/* Header */}
        <div className="grid grid-cols-12 gap-y-10 md:gap-x-12 items-end mb-14 md:mb-20">
          <div className="col-span-12 md:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#a01d3f] mb-6">
              <span className="text-[#f4f1ea]/40">[ 04 ]</span> &nbsp;—&nbsp; Foundation
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-semibold leading-[1] tracking-tight">
              Education<br />
              <span className="italic font-light">&amp; the basics.</span>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-5">
            <p className="text-base text-[#f4f1ea]/65 leading-relaxed max-w-md md:ml-auto">
              Where the fundamentals were forged — algorithms, systems, and the discipline to keep learning long after graduation.
            </p>
          </div>
        </div>

        {/* Single education card — large, structured */}
        <div className="grid grid-cols-12 gap-4 md:gap-5 reveal-up">
          {/* Main card */}
          <div className="col-span-12 lg:col-span-8 relative bg-[#0f0f0f] border border-[#f4f1ea]/8 p-7 md:p-10 hover:border-[#a01d3f]/40 transition-colors duration-500 group overflow-hidden">
            {/* Top corner brackets */}
            <div className="absolute top-0 left-0 w-12 h-12 pointer-events-none">
              <div className="absolute top-0 left-0 w-px h-8 bg-gradient-to-b from-[#a01d3f] to-transparent" />
              <div className="absolute top-0 left-0 h-px w-8 bg-gradient-to-r from-[#a01d3f] to-transparent" />
            </div>

            {/* Period badge */}
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#a01d3f]">
              / {edu.period}
            </span>

            {/* Icon + degree */}
            <div className="mt-6 mb-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-md bg-[#1a1a1a] border border-[#f4f1ea]/10 flex items-center justify-center group-hover:bg-[#a01d3f] group-hover:border-[#a01d3f] transition-colors duration-500 shrink-0">
                <GraduationCap size={20} strokeWidth={1.6} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-display text-2xl md:text-4xl font-semibold tracking-tight leading-tight mb-3">
                  {edu.degree}
                </h3>
                <div className="flex items-center gap-2 text-sm text-[#f4f1ea]/75 mb-1.5">
                  <BookOpen size={13} className="text-[#a01d3f]" />
                  <span className="font-medium">{edu.school}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#f4f1ea]/50">
                  <MapPin size={11} />
                  <span>{edu.location}</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm md:text-base text-[#f4f1ea]/70 leading-relaxed border-t border-[#f4f1ea]/8 pt-6">
              {edu.description}
            </p>
          </div>

          {/* Side stats — 2 stacked cards */}
          <div className="col-span-12 lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4 md:gap-5">
            {/* CGPA card */}
            <div className="relative bg-[#0f0f0f] border border-[#f4f1ea]/8 p-6 md:p-7 hover:border-[#a01d3f]/40 transition-colors duration-500 group overflow-hidden flex-1">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#f4f1ea]/45">
                CGPA
              </span>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="font-display text-5xl md:text-6xl font-semibold tracking-tight text-[#f4f1ea] group-hover:text-[#a01d3f] transition-colors duration-500">
                  {edu.cgpa}
                </span>
                <span className="font-mono text-sm text-[#f4f1ea]/40">/ 4.0</span>
              </div>
              <div className="mt-4 h-1 w-full bg-[#1a1a1a] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#a01d3f] rounded-full transition-all duration-1000"
                  style={{ width: `${(parseFloat(edu.cgpa) / 4) * 100}%` }}
                />
              </div>
            </div>

            {/* Honors card */}
            <div className="relative bg-[#0f0f0f] border border-[#f4f1ea]/8 p-6 md:p-7 hover:border-[#a01d3f]/40 transition-colors duration-500 group overflow-hidden flex-1">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#f4f1ea]/45">
                Honors
              </span>
              <div className="mt-3 flex items-center gap-3">
                <div className="w-9 h-9 rounded-md bg-[#1a1a1a] border border-[#f4f1ea]/10 flex items-center justify-center group-hover:bg-[#a01d3f] group-hover:border-[#a01d3f] transition-colors duration-500 shrink-0">
                  <Award size={16} className="text-[#f4f1ea]" />
                </div>
                <div>
                  <div className="font-display text-lg font-semibold leading-tight">
                    {edu.honors}
                  </div>
                  <div className="font-mono text-[10px] text-[#f4f1ea]/45 mt-0.5">
                    Academic merit
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
