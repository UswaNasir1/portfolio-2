import { experience, type ExperienceTone } from "@/data/content";
import { cn } from "@/lib/utils";

function toneClasses(tone: ExperienceTone) {
  switch (tone) {
    case "ink":
      return {
        card: "border-ink bg-ink text-white",
        muted: "text-white/70",
        metric: "text-accent",
        bullet: "text-white/85",
      };
    case "yellow":
      return {
        card: "border-yellow bg-yellow text-ink",
        muted: "text-ink/70",
        metric: "text-ink",
        bullet: "text-ink/85",
      };
    case "orange":
      return {
        card: "border-accent bg-accent text-ink",
        muted: "text-ink/75",
        metric: "text-ink",
        bullet: "text-ink/90",
      };
    default:
      return {
        card: "border-border bg-surface text-ink",
        muted: "text-muted",
        metric: "text-accent",
        bullet: "text-ink/85",
      };
  }
}

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-y scroll-mt-24"
    >
      <div className="container-site">
        <p className="label-caps mb-3">
          {experience.number} {experience.label}
        </p>
        <h2
          id="experience-heading"
          className="heading-display text-3xl md:text-5xl"
        >
          {experience.heading}
        </h2>

        <div className="mt-10 space-y-4">
          {experience.roles.map((role) => {
            const t = toneClasses(role.tone);
            const wide = role.tone === "ink";
            return (
              <article
                key={role.id}
                className={cn(
                  "rounded-card border p-6 transition hover:-translate-y-1 hover:shadow-lift md:p-8",
                  t.card,
                  wide && "md:min-h-[220px]",
                )}
              >
                <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                  <div className="min-w-0 flex-1">
                    <p className={cn("text-sm font-semibold", t.muted)}>
                      {role.period} · {role.location}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-display md:text-3xl">
                      {role.role}
                    </h3>
                    <p className="mt-1 text-base font-semibold">{role.company}</p>
                    <ul className="mt-5 space-y-2">
                      {role.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className={cn(
                            "flex gap-3 text-sm leading-relaxed",
                            t.bullet,
                          )}
                        >
                          <span aria-hidden="true" className="mt-1.5 shrink-0">
                            •
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="shrink-0 text-left md:max-w-[220px] md:text-right">
                    <p
                      className={cn(
                        "font-display font-bold tracking-display leading-none",
                        t.metric,
                        role.metric.length > 6
                          ? "text-3xl md:text-4xl"
                          : "text-5xl md:text-6xl",
                      )}
                    >
                      {role.metric}
                    </p>
                    <p className={cn("mt-2 text-sm", t.muted)}>
                      {role.metricLabel}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
