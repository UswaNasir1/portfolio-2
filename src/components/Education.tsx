import { education } from "@/data/content";

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="section-y"
    >
      <div className="container-site">
        <p className="label-caps mb-3">
          {education.number} {education.label}
        </p>
        <h2
          id="education-heading"
          className="heading-display text-3xl md:text-5xl"
        >
          {education.heading}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {education.items.map((item) => (
            <article
              key={item.id}
              className="rounded-card border border-border bg-surface p-6 transition hover:-translate-y-1 hover:shadow-lift md:p-8"
            >
              <p className="text-sm font-semibold text-muted">{item.period}</p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-display">
                {item.degree}
              </h3>
              <p className="mt-2 text-base font-medium text-ink">{item.school}</p>
              {item.honor && (
                <p className="mt-4 inline-flex rounded-full bg-soft px-3 py-1 text-xs font-semibold uppercase tracking-label text-ink">
                  {item.honor}
                </p>
              )}
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
