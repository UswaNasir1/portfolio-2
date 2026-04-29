import React from "react";
import { education } from "../mock";
import { GraduationCap, MapPin, Award, BookOpen } from "lucide-react";

const Education = () => {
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

        {/* Education cards */}
        <div className="space-y-4 md:space-y-5">
          {education.map((edu, idx) => (
            <div
              key={edu.id}
              className="group relative bg-[#0f0f0f] border border-[#f4f1ea]/8 p-6 md:p-8 transition-all duration-300 hover:border-[#a01d3f]/40 hover:scale-[1.005] overflow-hidden"
            >
              {/* Side accent bar */}
              <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#a01d3f]/0 group-hover:bg-[#a01d3f]/50 transition-colors duration-300" />

              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-11 h-11 rounded-md bg-[#1a1a1a] border border-[#f4f1ea]/10 flex items-center justify-center group-hover:bg-[#a01d3f] group-hover:border-[#a01d3f] transition-colors duration-300 shrink-0">
                    <GraduationCap size={18} strokeWidth={1.6} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#a01d3f]">
                      / {edu.period}
                    </span>
                    <h3 className="mt-2 font-display text-2xl md:text-3xl font-semibold tracking-tight leading-tight">
                      {edu.degree}
                    </h3>
                    <div className="mt-3 flex items-center gap-2 text-sm text-[#f4f1ea]/75 mb-1">
                      <BookOpen size={13} className="text-[#a01d3f] shrink-0" />
                      <span className="font-medium">{edu.school}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#f4f1ea]/50">
                      <MapPin size={11} />
                      <span>{edu.location}</span>
                    </div>
                  </div>
                </div>

                {/* Honor badge */}
                {edu.honors && (
                  <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-md bg-[#a01d3f]/10 border border-[#a01d3f]/30 self-start shrink-0">
                    <Award size={14} className="text-[#a01d3f]" />
                    <span className="font-mono text-xs font-medium text-[#f4f1ea]">
                      {edu.honors}
                    </span>
                  </div>
                )}
              </div>

              {/* Description */}
              {edu.description && (
                <p className="mt-6 pt-5 border-t border-[#f4f1ea]/8 text-sm text-[#f4f1ea]/70 leading-relaxed">
                  {edu.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
