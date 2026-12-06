import { achievements } from "@/data/content";
import { cn } from "@/lib/utils";

export function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="section-y scroll-mt-24"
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

                {item.links.length > 0 ? (
                  <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                    {item.links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            "text-sm font-semibold underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
                            dark
                              ? "text-yellow hover:text-white focus-visible:outline-yellow"
                              : "text-ink hover:text-accent focus-visible:outline-accent",
                          )}
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
