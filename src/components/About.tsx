import { about } from "@/data/content";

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
          className="heading-display max-w-4xl text-3xl md:text-5xl"
        >
          {about.heading}
        </h2>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-12">
          <p className="max-w-xl text-base leading-relaxed text-muted md:text-lg">
            {about.body}
          </p>

          <dl className="rounded-card border border-border bg-surface p-5 sm:p-6">
            {about.facts.map((fact, index) => (
              <div
                key={fact.label}
                className={
                  index === 0
                    ? "flex flex-col gap-1 py-3 first:pt-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                    : "flex flex-col gap-1 border-t border-border py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 last:pb-0"
                }
              >
                <dt className="shrink-0 text-[13px] font-semibold uppercase tracking-label text-muted">
                  {fact.label}
                </dt>
                <dd className="text-left text-sm font-bold text-ink sm:text-right sm:text-base">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
