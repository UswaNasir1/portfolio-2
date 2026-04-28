import React from "react";
import { education } from "../mock";
import { GraduationCap, MapPin, Award } from "lucide-react";

const Education = () => {
  return (
    <section id="education" className="section-padding bg-[#f4f1ea] text-[#0a0a0a] relative">
      <div className="container-x">
        <div className="max-w-3xl mb-16 md:mb-20">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#0a0a0a]/55 mb-6">
            <span className="text-[#0a0a0a]">[ 03 ]</span> &nbsp;—&nbsp; Education
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-semibold leading-[1] tracking-tight">
            A quiet obsession with<br />
            <span className="italic font-light">learning out loud.</span>
          </h2>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-px bg-[#0a0a0a]/15" />

          <ol className="space-y-12 md:space-y-16">
            {education.map((e, idx) => {
              const onLeft = idx % 2 === 0;
              return (
                <li key={e.id} className="relative">
                  {/* Dot with lime ring on hover */}
                  <span className="absolute left-4 md:left-1/2 -translate-x-1/2 top-2 w-3 h-3 rounded-full bg-[#0a0a0a] ring-4 ring-[#f4f1ea] outline outline-2 outline-[#cdff00]" />

                  <div className={`md:grid md:grid-cols-2 md:gap-12 ${onLeft ? "" : "md:[&>*:first-child]:order-2"}`}>
                    <div className={`pl-12 md:pl-0 ${onLeft ? "md:text-right md:pr-12" : "md:pl-12"}`}>
                      <span className="font-mono text-xs uppercase tracking-widest text-[#0a0a0a]/55">
                        {e.period}
                      </span>
                      <h3 className="mt-2 font-display text-2xl md:text-3xl font-semibold leading-snug">
                        {e.degree}
                      </h3>
                      <div className={`mt-2 flex items-center gap-2 text-sm text-[#0a0a0a]/70 ${onLeft ? "md:justify-end" : ""}`}>
                        <GraduationCap size={14} />
                        <span>{e.school}</span>
                      </div>
                      <div className={`mt-1 flex items-center gap-2 text-xs text-[#0a0a0a]/55 ${onLeft ? "md:justify-end" : ""}`}>
                        <MapPin size={12} />
                        <span>{e.location}</span>
                      </div>
                    </div>

                    <div className={`mt-5 md:mt-0 pl-12 md:pl-0 ${onLeft ? "md:pl-12" : "md:pr-12"}`}>
                      <div className="bg-[#0a0a0a] text-[#f4f1ea] border border-[#0a0a0a] rounded-xl p-6 hover-lift hover:border-[#cdff00]">
                        <p className="text-sm leading-relaxed text-[#f4f1ea]/80">{e.description}</p>
                        <ul className="mt-5 space-y-2">
                          {e.achievements.map((a) => (
                            <li key={a} className="flex items-start gap-2 text-sm text-[#f4f1ea]/85">
                              <Award size={14} className="mt-[3px] text-[#cdff00] shrink-0" />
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
