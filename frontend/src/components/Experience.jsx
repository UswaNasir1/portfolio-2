import React, { useState } from "react";
import { experience } from "../mock";
import { Briefcase, MapPin, ChevronDown } from "lucide-react";

const ExperienceCard = ({ exp, idx, isOpen, onToggle }) => {
  const isCurrent = exp.period === "Current";
  return (
    <div className="reveal-up" style={{ animationDelay: `${idx * 80}ms` }}>
      <div
        className={`relative bg-[#0f0f0f] border transition-all duration-500 overflow-hidden ${
          isOpen
            ? "border-[#a01d3f]/50"
            : "border-[#f4f1ea]/8 hover:border-[#a01d3f]/30"
        }`}
      >
        {/* Vertical accent bar (left edge) */}
        <span
          className={`absolute left-0 top-0 bottom-0 w-[3px] transition-all duration-500 ${
            isOpen ? "bg-[#a01d3f]" : "bg-[#a01d3f]/0 group-hover:bg-[#a01d3f]/40"
          }`}
        />

        {/* Header (always visible, click to expand) */}
        <button
          onClick={onToggle}
          className="w-full text-left p-6 md:p-8 flex items-start justify-between gap-6 group"
        >
          <div className="flex-1 min-w-0">
            {/* Period chip */}
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <span
                className={`font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-sm border ${
                  isCurrent
                    ? "bg-[#a01d3f] text-[#f4f1ea] border-[#a01d3f]"
                    : "bg-transparent text-[#f4f1ea]/55 border-[#f4f1ea]/15"
                }`}
              >
                {isCurrent && (
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#f4f1ea] mr-1.5 animate-pulse" />
                )}
                {exp.period}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#f4f1ea]/40">
                Role 0{idx + 1} / {experience.length}
              </span>
            </div>

            {/* Role + company */}
            <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight leading-tight mb-2">
              {exp.role}
            </h3>
            <div className="flex items-center gap-4 flex-wrap text-sm text-[#f4f1ea]/65">
              <span className="flex items-center gap-1.5">
                <Briefcase size={13} className="text-[#a01d3f]" />
                <span className="font-medium text-[#f4f1ea]/85">{exp.company}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin size={12} />
                {exp.location}
              </span>
            </div>
          </div>

          {/* Toggle icon */}
          <div
            className={`shrink-0 w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-500 ${
              isOpen
                ? "bg-[#a01d3f] border-[#a01d3f] rotate-180"
                : "border-[#f4f1ea]/20 group-hover:border-[#a01d3f]/60"
            }`}
          >
            <ChevronDown size={16} />
          </div>
        </button>

        {/* Expandable bullets */}
        <div
          className={`grid transition-all duration-500 ease-out ${
            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="px-6 md:px-8 pb-7 pt-1 border-t border-[#f4f1ea]/8">
              <ul className="space-y-3 mt-5">
                {exp.bullets.map((b, i) => (
                  <li key={i} className="flex gap-3 text-sm leading-relaxed text-[#f4f1ea]/75">
                    <span className="font-mono text-[10px] text-[#a01d3f] mt-1.5 shrink-0">
                      0{i + 1}
                    </span>
                    <span>
                      {b.text}
                      {b.metric && (
                        <>
                          {" "}
                          <span className="font-mono font-semibold text-[#a01d3f] bg-[#a01d3f]/10 px-1.5 py-0.5 rounded">
                            {b.metric}
                          </span>
                        </>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Experience = () => {
  // First card open by default
  const [openId, setOpenId] = useState(experience[0].id);

  const toggle = (id) => setOpenId((cur) => (cur === id ? null : id));

  return (
    <section id="experience" className="section-padding bg-[#0a0a0a] text-[#f4f1ea] relative grain overflow-hidden">
      <div className="container-x relative">
        {/* Header */}
        <div className="grid grid-cols-12 gap-y-10 md:gap-x-12 items-end mb-14 md:mb-20">
          <div className="col-span-12 md:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#a01d3f] mb-6">
              <span className="text-[#f4f1ea]/40">[ 03 ]</span> &nbsp;—&nbsp; Journey
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-semibold leading-[1] tracking-tight">
              Experience<br />
              <span className="italic font-light">in production.</span>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-5">
            <p className="text-base text-[#f4f1ea]/65 leading-relaxed max-w-md md:ml-auto">
              Five roles, three companies, a lot of incidents survived. Click any role to expand the highlights and impact metrics.
            </p>
          </div>
        </div>

        {/* Cards stack */}
        <div className="space-y-3 md:space-y-4">
          {experience.map((exp, idx) => (
            <ExperienceCard
              key={exp.id}
              exp={exp}
              idx={idx}
              isOpen={openId === exp.id}
              onToggle={() => toggle(exp.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
