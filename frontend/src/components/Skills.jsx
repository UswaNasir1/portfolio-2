import React from "react";
import { skills } from "../mock";
import * as Icons from "lucide-react";
import { getSkillIcon } from "../lib/skillIcons";

const SkillChip = ({ name }) => {
  const Icon = getSkillIcon(name);
  return (
    <span
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium border border-[#a01d3f]/40 bg-[#a01d3f]/12 text-[#f4f1ea] transition-all duration-200 hover:border-[#a01d3f] hover:bg-[#a01d3f]/25 hover:scale-[1.05] cursor-default"
    >
      <Icon className="w-3.5 h-3.5 shrink-0 text-[#f4f1ea]" />
      <span>{name}</span>
    </span>
  );
};

const SkillCategoryCard = ({ group }) => {
  const Icon = Icons[group.icon] || Icons.Sparkles;
  return (
    <div className="group relative bg-[#0f0f0f] border border-[#f4f1ea]/8 p-6 md:p-7 transition-all duration-300 hover:border-[#a01d3f]/50 hover:scale-[1.015] hover:bg-[#121212] overflow-hidden">
      {/* Bordeaux side bar slides in on hover */}
      <span className="absolute left-0 top-6 bottom-6 w-[2px] bg-[#a01d3f] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-400" />

      {/* Header row */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-[#1a1a1a] border border-[#f4f1ea]/10 flex items-center justify-center group-hover:bg-[#a01d3f] group-hover:border-[#a01d3f] transition-colors duration-300">
            <Icon size={16} strokeWidth={1.7} className="text-[#f4f1ea]" />
          </div>
          <div>
            <h3 className="font-display text-lg md:text-xl font-semibold tracking-tight leading-none">
              {group.category}
            </h3>
            <span className="font-mono text-[10px] text-[#f4f1ea]/40 mt-1 inline-block">
              {group.code}
            </span>
          </div>
        </div>
        <span className="font-mono text-[10px] text-[#a01d3f]">
          [{group.items.length}]
        </span>
      </div>

      {/* Chips with real brand icons */}
      <div className="flex flex-wrap gap-2">
        {group.items.map((item) => (
          <SkillChip key={item} name={item} />
        ))}
      </div>
    </div>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="section-padding bg-[#0a0a0a] text-[#f4f1ea] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-px h-32 bg-gradient-to-b from-[#a01d3f] to-transparent pointer-events-none" />

      <div className="container-x relative">
        {/* Header */}
        <div className="grid grid-cols-12 gap-y-10 md:gap-x-12 items-end mb-14 md:mb-20">
          <div className="col-span-12 md:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#a01d3f] mb-6">
              <span className="text-[#f4f1ea]/40">[ 02 ]</span> &nbsp;—&nbsp; Expertise
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-semibold leading-[1] tracking-tight">
              Skills &amp;<br />
              <span className="italic font-light">Technologies.</span>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-5">
            <p className="text-base text-[#f4f1ea]/65 leading-relaxed max-w-md md:ml-auto">
              Four years in production, I've built strong opinions about what to reach for first — and what to keep on the bench. Here's the working stack.
            </p>
          </div>
        </div>

        {/* Category cards — 6 cards in 3-col grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {skills.map((group) => (
            <SkillCategoryCard key={group.category} group={group} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
