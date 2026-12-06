import { skills } from "@/data/content";
import { cn } from "@/lib/utils";

const tickerColors = ["text-white", "text-yellow", "text-accent"] as const;

export function Skills() {
  const loop = [...skills.ticker, ...skills.ticker];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-y scroll-mt-24"
    >
      <div className="container-site">
        <p className="label-caps mb-3">
          {skills.number} {skills.label}
        </p>
        <h2 id="skills-heading" className="heading-display text-3xl md:text-5xl">
          {skills.heading}
        </h2>
        <p className="sr-only">
          Core stack: {skills.ticker.join(", ")}.
        </p>
      </div>

      <div
        className="mt-10 overflow-hidden border-y border-ink bg-ink py-6"
        aria-hidden="true"
      >
        <div className="ticker-track flex w-max gap-10 whitespace-nowrap px-6">
          {loop.map((item, i) => (
            <span
              key={`${item}-${i}`}
              className={cn(
                "font-display text-3xl font-bold tracking-display md:text-5xl",
                tickerColors[i % tickerColors.length],
              )}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="container-site mt-10">
        <div className="flex flex-wrap gap-4">
          {skills.groups.map((group) => {
            const isOrange = group.tone === "orange";
            const isYellow = group.tone === "yellow";
            return (
              <article
                key={group.title}
                className={cn(
                  "min-w-[260px] flex-1 rounded-card border p-6 transition hover:-translate-y-1 hover:shadow-lift",
                  isOrange && "border-accent bg-accent",
                  isYellow && "border-yellow bg-yellow",
                  !isOrange && !isYellow && "border-border bg-surface",
                  group.title === "Frontend" && "md:basis-[48%]",
                  group.title === "Backend & Data" && "md:basis-[48%]",
                  group.title === "Cloud, DevOps & Testing" && "md:basis-full",
                )}
              >
                <h3
                  className={cn(
                    "font-display text-xl font-bold tracking-display",
                    "text-ink",
                  )}
                >
                  {group.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item}>
                      <span
                        className={cn(
                          isOrange || isYellow ? "chip-on-accent" : "chip",
                        )}
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
