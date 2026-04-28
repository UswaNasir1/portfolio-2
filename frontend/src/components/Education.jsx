import React from "react";
import { education } from "../mock";
import { GraduationCap, MapPin, Award } from "lucide-react";

const Education = () => {
  return (
    <section id="education" className="section-padding bg-[#f0ede5] relative">
      <div className="container-x">
        <div className="max-w-3xl mb-16 md:mb-20">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#d4583a] mb-6">
            — 03 / Education
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight tracking-tight">
            A quiet obsession with<br />
            <span className="italic font-light">learning out loud.</span>
          </h2>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-px bg-[#161616]/15" />

          <ol className="space-y-12 md:space-y-16">
            {education.map((e, idx) => {
              const onLeft = idx % 2 === 0;
              return (
                <li key={e.id} className="relative">
                  {/* Dot */}
                  <span className="absolute left-4 md:left-1/2 -translate-x-1/2 top-2 w-3 h-3 rounded-full bg-[#d4583a] ring-4 ring-[#f0ede5]" />

                  <div className={`md:grid md:grid-cols-2 md:gap-12 ${onLeft ? "" : "md:[&>*:first-child]:order-2"}`}>
                    <div className={`pl-12 md:pl-0 ${onLeft ? "md:text-right md:pr-12" : "md:pl-12"}`}>
                      <span className="font-mono text-xs uppercase tracking-widest text-[#161616]/55">
                        {e.period}
                      </span>
                      <h3 className="mt-2 font-display text-2xl md:text-3xl font-semibold leading-snug">
                        {e.degree}
                      </h3>
                      <div className="mt-2 flex items-center gap-2 text-sm text-[#161616]/70"
                           style={{ justifyContent: onLeft ? "flex-start" : "flex-start" }}>
                        <span className={`flex items-center gap-2 ${onLeft ? "md:ml-auto" : ""}`}>
                          <GraduationCap size={14} className="text-[#d4583a]" />
                          {e.school}
                        </span>
                      </div>
                      <div className={`mt-1 flex items-center gap-2 text-xs text-[#161616]/55 ${onLeft ? "md:justify-end" : ""}`}>
                        <MapPin size={12} />
                        <span>{e.location}</span>
                      </div>
                    </div>

                    <div className={`mt-5 md:mt-0 pl-12 md:pl-0 ${onLeft ? "md:pl-12" : "md:pr-12 md:text-right"}`}>
                      <div className="bg-white/80 backdrop-blur border border-[#161616]/8 rounded-xl p-6 hover-lift">
                        <p className="text-sm leading-relaxed text-[#161616]/75">{e.description}</p>
                        <ul className="mt-5 space-y-2">
                          {e.achievements.map((a) => (
                            <li key={a} className="flex items-start gap-2 text-sm text-[#161616]/80">
                              <Award size={14} className="mt-[3px] text-[#d4583a] shrink-0" />
                              <span>{a}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Education;
