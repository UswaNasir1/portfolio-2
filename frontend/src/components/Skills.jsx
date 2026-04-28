import React, { useEffect, useRef, useState } from "react";
import { skills, tools } from "../mock";

const Skills = () => {
  const [active, setActive] = useState(skills[0].category);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const activeGroup = skills.find((s) => s.category === active);

  return (
    <section id="skills" className="section-padding bg-[#f8f6f1] relative" ref={ref}>
      <div className="container-x">
        <div className="grid grid-cols-12 gap-y-10 md:gap-x-12 items-start">
          <div className="col-span-12 md:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#d4583a] mb-6">
              — 02 / Skills
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight tracking-tight">
              The toolbox —<br />
              <span className="italic font-light">honed, opinionated.</span>
            </h2>
            <p className="mt-6 text-[#161616]/70 text-base leading-relaxed max-w-md">
              Five years in, I've narrowed down to a stack I trust to ship
              fast and maintain calmly. Pick a category to see the details.
            </p>

            <div className="mt-10 flex flex-wrap gap-2">
              {skills.map((s) => (
                <button
                  key={s.category}
                  onClick={() => setActive(s.category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-300 ${
                    active === s.category
                      ? "bg-[#161616] text-[#f8f6f1] border-[#161616]"
                      : "bg-transparent text-[#161616]/70 border-[#161616]/20 hover:border-[#161616]/60"
                  }`}
                >
                  {s.category}
                </button>
              ))}
            </div>
          </div>

          <div className="col-span-12 md:col-span-7">
            <div className="bg-white border border-[#161616]/8 rounded-2xl p-7 md:p-10 shadow-[0_1px_2px_rgba(22,22,22,0.04)]">
              <div className="flex items-baseline justify-between mb-8">
                <h3 className="font-display text-2xl font-semibold">{activeGroup.category}</h3>
                <span className="font-mono text-xs uppercase tracking-widest text-[#161616]/45">
                  {activeGroup.items.length} skills
                </span>
              </div>
              <ul className="space-y-6">
                {activeGroup.items.map((item, i) => (
                  <li key={item.name}>
                    <div className="flex items-baseline justify-between mb-2">
                      <span className="font-medium text-[#161616]">{item.name}</span>
                      <span className="font-mono text-xs text-[#161616]/50">{item.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-bar-fill"
                        style={{
                          width: visible ? `${item.level}%` : "0%",
                          transitionDelay: `${i * 90}ms`,
                        }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10">
              <div className="font-mono text-xs uppercase tracking-widest text-[#161616]/45 mb-4">
                Daily drivers
              </div>
              <div className="flex flex-wrap gap-2">
                {tools.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1.5 rounded-md text-xs font-medium bg-[#f0ede5] text-[#161616]/75 border border-[#161616]/8 hover:border-[#d4583a]/40 hover:text-[#161616] transition-colors"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
