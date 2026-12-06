import { education } from "@/data/content";

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="section-y scroll-mt-24"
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

              <div className="mt-4 flex flex-wrap items-center gap-3">
                {item.honor ? (
                  <p className="inline-flex rounded-full bg-yellow px-3 py-1 text-xs font-semibold text-ink">
                    {item.honor}
                  </p>
                ) : null}
                {item.certificateUrl ? (
                  <a
                    href={item.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-ink underline underline-offset-4 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    Certificate ↗
                  </a>
                ) : null}
              </div>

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
