import { hero } from "@/data/content";
import { AtAGlance } from "@/components/AtAGlance";
import { ScrollLink } from "@/components/ScrollLink";

export function Hero() {
  return (
    <>
      <section
        id="top"
        aria-labelledby="hero-heading"
        className="section-y pt-10 md:pt-16"
      >
        <div className="container-site">
          <p className="mb-8 inline-flex max-w-full items-center rounded-full bg-yellow px-4 py-2 text-sm font-semibold text-ink">
            {hero.availability}
          </p>

          <h1 id="hero-heading" className="heading-display">
            <span
              className="block leading-[0.92] tracking-tightest"
              style={{ fontSize: "clamp(48px, 12vw, 200px)" }}
            >
              {hero.name}
              <span className="text-accent" aria-hidden="true">
                .
              </span>
            </span>
            <span
              className="mt-4 block max-w-5xl font-bold leading-[1.15] tracking-display"
              style={{ fontSize: "clamp(24px, 4.2vw, 56px)" }}
            >
              {hero.subtitleBefore}{" "}
              <span className="inline rounded-full bg-accent px-3 py-1 text-ink sm:px-4">
                {hero.subtitleHighlight}
              </span>{" "}
              {hero.subtitleAfter}
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            {hero.paragraph}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={hero.primaryCta.href} className="btn-primary min-h-11">
              {hero.primaryCta.label}
            </a>
            <ScrollLink to="experience" className="btn-secondary min-h-11">
              {hero.secondaryCta.label}
            </ScrollLink>
          </div>

          <dl className="mt-14 grid grid-cols-1 gap-6 border-t border-border pt-8 sm:grid-cols-3">
            {hero.stats.map((stat) => (
              <div key={stat.value}>
                <dt className="font-display text-3xl font-bold tracking-display text-ink md:text-4xl">
                  {stat.value}
                </dt>
                <dd className="mt-2 max-w-[220px] text-sm leading-relaxed text-muted">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <AtAGlance />
    </>
  );
}
