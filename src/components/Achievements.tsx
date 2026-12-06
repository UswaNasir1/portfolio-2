import { achievements } from "@/data/content";
import { cn } from "@/lib/utils";

export function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="section-y"
    >
      <div className="container-site">
        <p className="label-caps mb-3">
          {achievements.number} {achievements.label}
        </p>
        <h2
          id="achievements-heading"
          className="heading-display text-3xl md:text-5xl"
        >
          {achievements.heading}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {achievements.items.map((item) => {
            const dark = item.tone === "ink";
            return (
              <article
                key={item.title}
                className={cn(
                  "rounded-card border p-6 transition hover:-translate-y-1 hover:shadow-lift",
                  dark
                    ? "border-ink bg-ink text-white"
                    : "border-border bg-surface text-ink",
                )}
              >
                <p
                  className={cn(
                    "font-display text-2xl font-bold tracking-display",
                    dark ? "text-yellow" : "text-ink",
                  )}
                >
                  {item.title}
                </p>
                <p
                  className={cn(
                    "mt-2 text-sm font-semibold",
                    dark ? "text-white/90" : "text-ink",
                  )}
                >
                  {item.org}
                </p>
                <p
                  className={cn(
                    "mt-4 text-sm leading-relaxed",
                    dark ? "text-white/70" : "text-muted",
                  )}
                >
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
