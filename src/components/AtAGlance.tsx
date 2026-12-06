import { atAGlance } from "@/data/content";
import { cn } from "@/lib/utils";

export function AtAGlance() {
  return (
    <section
      aria-labelledby="at-a-glance-heading"
      className="pb-16 md:pb-20"
    >
      <div className="container-site">
        <p className="label-caps mb-3">{atAGlance.label}</p>
        <h2
          id="at-a-glance-heading"
          className="heading-display text-3xl md:text-5xl"
        >
          {atAGlance.heading}
        </h2>

        <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {atAGlance.items.map((tile) => (
            <li
              key={tile.label}
              className={cn(
                "rounded-card border p-5",
                tile.tone === "ink" && "border-ink bg-ink text-white",
                tile.tone === "yellow" && "border-yellow bg-yellow text-ink",
                tile.tone === "surface" && "border-border bg-surface text-ink",
              )}
            >
              <p
                className={cn(
                  "text-[13px] font-semibold uppercase tracking-label",
                  tile.tone === "ink" ? "text-white/60" : "text-muted",
                )}
              >
                {tile.label}
              </p>
              <p
                className={cn(
                  "mt-2 font-display text-[22px] font-bold leading-snug tracking-display",
                  tile.tone === "ink" ? "text-white" : "text-ink",
                )}
              >
                {tile.value}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
