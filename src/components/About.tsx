import { about } from "@/data/content";
import { cn } from "@/lib/utils";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-y"
    >
      <div className="container-site">
        <p className="label-caps mb-3">
          {about.number} {about.label}
        </p>
        <h2
          id="about-heading"
          className="heading-display max-w-3xl text-3xl md:text-5xl"
        >
          {about.heading}
        </h2>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted md:text-lg">
          {about.body}
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {about.pillars.map((pillar) => (
            <article
              key={pillar.title}
              className={cn(
                "rounded-card border border-border p-6 transition hover:-translate-y-1 hover:shadow-lift",
                pillar.tone === "yellow" ? "bg-yellow" : "bg-surface",
              )}
            >
              <h3 className="font-display text-xl font-bold tracking-display">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/80">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
