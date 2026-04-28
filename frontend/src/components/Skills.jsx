import React, { useState } from "react";
import { skills, tools } from "../mock";
import * as Icons from "lucide-react";
import { ChevronRight } from "lucide-react";

const getIcon = (name) => {
  // Map non-existing icon names to fallbacks
  const aliasMap = { Snake: "Code2" };
  const lookup = aliasMap[name] || name;
  const C = Icons[lookup];
  return C || Icons.Sparkles;
};

const SkillCard = ({ item, index }) => {
  const Icon = getIcon(item.icon);
  return (
    <div
      className="group relative bracket-corners bg-[#0f0f0f] border border-[#f4f1ea]/8 p-6 md:p-7 hover-lift hover:border-[#a01d3f]/40 cursor-default"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* Top row: icon + index */}
      <div className="flex items-start justify-between mb-8">
        <div className="w-12 h-12 rounded-lg bg-[#1a1a1a] flex items-center justify-center group-hover:bg-[#a01d3f] transition-colors duration-300">
          <Icon size={20} className="text-[#f4f1ea] group-hover:text-[#0a0a0a] transition-colors" strokeWidth={1.6} />
        </div>
        <span className="font-mono text-[10px] text-[#f4f1ea]/35 mt-2">
          0{index + 1}
        </span>
      </div>

      {/* Skill name */}
      <h4 className="font-display text-xl md:text-2xl font-semibold tracking-tight mb-2 text-[#f4f1ea]">
        {item.name}
      </h4>

      {/* Description */}
      <p className="text-sm text-[#f4f1ea]/55 leading-relaxed">
        {item.note}
      </p>

      {/* Bottom hover indicator */}
      <div className="mt-6 pt-4 border-t border-[#f4f1ea]/8 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#f4f1ea]/35 group-hover:text-[#a01d3f] transition-colors">
          ready
        </span>
        <ChevronRight size={14} className="text-[#f4f1ea]/25 group-hover:text-[#a01d3f] group-hover:translate-x-1 transition-all" />
      </div>
    </div>
  );
};

const Skills = () => {
  const [active, setActive] = useState(skills[0].category);
  const activeGroup = skills.find((s) => s.category === active);

  return (
    <section id="skills" className="section-padding bg-[#0a0a0a] text-[#f4f1ea] relative grain overflow-hidden">
      {/* Lime corner accent */}
      <div className="absolute top-0 right-0 w-px h-32 bg-gradient-to-b from-[#a01d3f] to-transparent pointer-events-none" />

      <div className="container-x relative">
        {/* Header */}
        <div className="grid grid-cols-12 gap-y-10 md:gap-x-12 items-end mb-14 md:mb-20">
          <div className="col-span-12 md:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#a01d3f] mb-6">
              <span className="text-[#f4f1ea]/40">[ 02 ]</span> &nbsp;—&nbsp; Skills
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-semibold leading-[1] tracking-tight">
              The toolbox —<br />
              <span className="italic font-light">honed, opinionated.</span>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-5">
            <p className="text-base text-[#f4f1ea]/65 leading-relaxed max-w-md md:ml-auto">
              Five years in, I've narrowed down to a stack I trust to ship fast and maintain calmly. Pick a domain to peek inside.
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-10 md:mb-12">
          {skills.map((s) => (
            <button
              key={s.category}
              onClick={() => setActive(s.category)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium border transition-all duration-300 font-mono ${
                active === s.category
                  ? "bg-[#a01d3f] text-[#0a0a0a] border-[#a01d3f]"
                  : "bg-transparent text-[#f4f1ea]/65 border-[#f4f1ea]/15 hover:border-[#a01d3f]/50 hover:text-[#f4f1ea]"
              }`}
            >
              {s.category}
              <span className="ml-2 opacity-60">[{s.items.length}]</span>
            </button>
          ))}
        </div>

        {/* Active category meta strip */}
        <div className="flex items-baseline justify-between flex-wrap gap-3 mb-8 pb-6 border-b border-[#f4f1ea]/10">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-xs text-[#a01d3f]">{activeGroup.code}</span>
            <span className="text-sm text-[#f4f1ea]/65 hidden sm:inline">{activeGroup.blurb}</span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#f4f1ea]/45">
            {activeGroup.items.length} skills
          </span>
        </div>

        {/* Cards grid */}
        <div
          key={active}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
        >
          {activeGroup.items.map((item, idx) => (
            <div key={item.name} className="reveal-up" style={{ animationDelay: `${idx * 70}ms` }}>
              <SkillCard item={item} index={idx} />
            </div>
          ))}
        </div>

        {/* Tools marquee */}
        <div className="mt-20 md:mt-24 pt-10 border-t border-[#f4f1ea]/10">
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#f4f1ea]/45">
              Daily drivers
            </span>
            <span className="flex-1 h-px bg-[#f4f1ea]/10" />
          </div>
          <div className="relative overflow-hidden"
               style={{ maskImage: "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)",
                        WebkitMaskImage: "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)" }}>
            <div className="flex gap-6 md:gap-10 animate-marquee whitespace-nowrap w-max">
              {[...tools, ...tools].map((t, i) => (
                <span
                  key={`${t}-${i}`}
                  className="font-display text-2xl md:text-4xl font-semibold tracking-tight text-[#f4f1ea]/40 hover:text-[#a01d3f] transition-colors"
                >
                  {t}
                  <span className="text-[#a01d3f] mx-3 md:mx-5">/</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
